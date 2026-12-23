import { pool } from "../../config/db.js";
import { AppError } from "../../utils/app-error.js";

type EventData = {
  title: string;
  description: string;
  category: string;
  date: string;
  location: string;
  total_seats: number;
  price: number;
};
//create event function
export const createEvent = async (data: EventData, organizerId: number) => {
  const result = await pool.query(
    `INSERT INTO events (
      title, description, category, date, location,
      total_seats, available_seats, price, organizer_id
    )
    VALUES ($1, $2, $3, $4, $5, $6, $6, $7, $8)
    RETURNING *`,
    [
      data.title,
      data.description,
      data.category,
      data.date,
      data.location,
      data.total_seats,
      data.price,
      organizerId
    ]
  );

  return result.rows[0];
};

//get all events function
export const getAllEvents = async () => {
  const result = await pool.query(
    "SELECT * FROM events ORDER BY date ASC"
  );

  return result.rows;
};

//get event by id 
export const getEventById = async (id: number) => {
  const result = await pool.query(
    "SELECT * FROM events WHERE id = $1",
    [id]
  );

  return result.rows[0];
};


//update event function
export const updateEvent = async (
  id: number,
  organizerId: number,
  data: Partial<EventData>
) => {
  const event = await pool.query(
    "SELECT organizer_id FROM events WHERE id = $1",
    [id]
  );

  if (event.rows.length === 0) {
    throw new AppError("Event not found", 404);
  }

  if (event.rows[0].organizer_id !== organizerId) {
    throw new AppError("You cannot update this event", 403);
  }

  const result = await pool.query(
    `UPDATE events
     SET title = COALESCE($1, title),
         description = COALESCE($2, description),
         category = COALESCE($3, category),
         date = COALESCE($4, date),
         location = COALESCE($5, location),
         total_seats = COALESCE($6, total_seats),
         available_seats = available_seats + COALESCE($6, total_seats) - total_seats,
         price = COALESCE($7, price),
         updated_at = NOW()
     WHERE id = $8
     RETURNING *`,
    [
      data.title ?? null,
      data.description ?? null,
      data.category ?? null,
      data.date ?? null,
      data.location ?? null,
      data.total_seats ?? null,
      data.price ?? null,
      id
    ]
  );

  return result.rows[0];
};

//delete event function
export const deleteEvent = async (
  id: number,
  userId: number,
  role: string
) => {
  const event = await pool.query(
    "SELECT * FROM events WHERE id = $1",
    [id]
  );

  if (event.rows.length === 0) {
    throw new AppError("Event not found", 404);
  }

  if (role !== "organizer") {
    throw new AppError("Only organizers can delete events", 403);
  }

  if (event.rows[0].organizer_id !== userId) {
    throw new AppError("You cannot delete this event", 403);
  }

  const booking = await pool.query(
    `SELECT id FROM bookings
     WHERE event_id = $1 AND status = 'confirmed'
     LIMIT 1`,
    [id]
  );

  if (booking.rows.length > 0) {
    throw new AppError(
      "Cannot delete event with confirmed bookings",
      400
    );
  }

  await pool.query(
    "DELETE FROM events WHERE id = $1",
    [id]
  );
};