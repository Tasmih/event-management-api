import bcrypt from "bcrypt";
import { pool } from "../../config/db.js";
import { AppError } from "../../utils/app-error.js";
import jwt, { type SignOptions } from "jsonwebtoken";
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



export const loginUser = async (email: string, password: string) => {
  const result = await pool.query(
    "SELECT id, name, email, password, role FROM users WHERE email = $1",
    [email]
  );

  const user = result.rows[0];

  if (!user || !(await bcrypt.compare(password, user.password))) {
    throw new AppError("Invalid email or password", 401);
  }

  const secret = process.env.JWT_SECRET;

  if (!secret) {
    throw new Error("JWT_SECRET is missing");
  }

  const signOptions: SignOptions = {
  expiresIn: (process.env.JWT_EXPIRES_IN || "7d") as NonNullable<SignOptions["expiresIn"]>
};

const token = jwt.sign(
  { id: user.id, role: user.role },
  secret,
  signOptions
);

  return {
    token,
    user: {
      id: user.id,
      name: user.name,
      email: user.email,
      role: user.role
    }
  };
};