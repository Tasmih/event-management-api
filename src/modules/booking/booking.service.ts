import { pool } from "../../config/db.js";
import { AppError } from "../../utils/app-error.js";


//create booking function
export const createBooking = async (
  eventId: number,
  attendeeId: number,
  ticketsBooked: number
) => {
  const client = await pool.connect();

  try {
    await client.query("BEGIN");

    const event = await client.query(
      "SELECT * FROM events WHERE id = $1 FOR UPDATE",
      [eventId]
    );

    if (event.rows.length === 0) {
      throw new AppError("Event not found", 404);
    }

    const eventData = event.rows[0];

    if (Number(eventData.organizer_id) === attendeeId) {
      throw new AppError("You cannot book your own event", 403);
    }

    if (new Date(eventData.date) <= new Date()) {
      throw new AppError("Event has already passed", 400);
    }

    if (Number(eventData.available_seats) < ticketsBooked) {
      throw new AppError(
        "Insufficient available seats for this event",
        400
      );
    }

    const totalPrice = Number(eventData.price) * ticketsBooked;

    await client.query(
      `UPDATE events
       SET available_seats = available_seats - $1,
           updated_at = NOW()
       WHERE id = $2`,
      [ticketsBooked, eventId]
    );

    const booking = await client.query(
      `INSERT INTO bookings (
        event_id,
        attendee_id,
        tickets_booked,
        total_price,
        status
      )
      VALUES ($1, $2, $3, $4, 'confirmed')
      RETURNING *`,
      [eventId, attendeeId, ticketsBooked, totalPrice]
    );

    await client.query("COMMIT");

    return booking.rows[0];

  } catch (error) {
    await client.query("ROLLBACK");
    throw error;

  } finally {
    client.release();
  }
};

//get user booking function
export const getUserBookings = async (userId: number) => {
  const result = await pool.query(
    `SELECT
      b.id,
      json_build_object(
        'id', e.id,
        'title', e.title,
        'date', e.date,
        'location', e.location
      ) AS event,
      b.tickets_booked,
      b.total_price,
      b.status,
      b.created_at
    FROM bookings b
    JOIN events e ON b.event_id = e.id
    WHERE b.attendee_id = $1
    ORDER BY b.created_at DESC`,
    [userId]
  );

  return result.rows;
};


//cancel booking function
export const cancelBooking = async (
  bookingId: number,
  userId: number
) => {
  const client = await pool.connect();

  try {
    await client.query("BEGIN");

    const booking = await client.query(
      `SELECT b.*, e.date
       FROM bookings b
       JOIN events e ON b.event_id = e.id
       WHERE b.id = $1
       FOR UPDATE OF b, e`,
      [bookingId]
    );

    if (booking.rows.length === 0) {
      throw new AppError("Booking not found", 404);
    }

    const bookingData = booking.rows[0];

    if (Number(bookingData.attendee_id) !== userId) {
      throw new AppError("You cannot cancel this booking", 403);
    }

    if (bookingData.status === "cancelled") {
      throw new AppError("Booking is already cancelled", 409);
    }

    if (new Date(bookingData.date) <= new Date()) {
      throw new AppError("Event has already started", 400);
    }

    const result = await client.query(
      `UPDATE bookings
       SET status = 'cancelled',
           updated_at = NOW()
       WHERE id = $1
       RETURNING *`,
      [bookingId]
    );

    await client.query(
      `UPDATE events
       SET available_seats = available_seats + $1,
           updated_at = NOW()
       WHERE id = $2`,
      [bookingData.tickets_booked, bookingData.event_id]
    );

    await client.query("COMMIT");

    return result.rows[0];

  } catch (error) {
    await client.query("ROLLBACK");
    throw error;

  } finally {
    client.release();
  }
};