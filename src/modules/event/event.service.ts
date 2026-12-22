import { pool } from "../../config/db.js";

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

//get all events func:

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