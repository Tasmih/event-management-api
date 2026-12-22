import bcrypt from "bcrypt";
import { pool } from "../../config/db.js";
import { AppError } from "../../utils/app-error.js";

type SignupData = {
  name: string;
  email: string;
  password: string;
  role: "attendee" | "organizer";
};

export const registerUser = async (data: SignupData) => {
  const hashedPassword = await bcrypt.hash(data.password, 10);

  try {
    const result = await pool.query(
      `INSERT INTO users (name, email, password, role)
       VALUES ($1, $2, $3, $4)
       RETURNING id, name, email, role, created_at, updated_at`,
      [data.name, data.email, hashedPassword, data.role]
    );

    return result.rows[0];
  } catch (error) {
    if (
      typeof error === "object" &&
      error !== null &&
      "code" in error &&
      error.code === "23505"
    ) {
      throw new AppError("Email already registered", 409);
    }

    throw error;
  }
};