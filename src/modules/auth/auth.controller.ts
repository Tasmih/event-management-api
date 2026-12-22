import { Request, Response } from "express";
import { registerUser } from "./auth.service.js";
import { AppError } from "../../utils/app-error.js";
import { loginUser } from "./auth.service.js";

export const signup = async (req: Request, res: Response) => {
  const body = req.body;

  if (!body || typeof body !== "object" || Array.isArray(body)) {
    throw new AppError("Validation Error", 400, [
      { field: "body", message: "Invalid request body" },
    ]);
  }

  const { name, email, password, role } = body;

  const errors: { field: string; message: string }[] = [];

  if (typeof name !== "string" || !name.trim() || name.length > 100) {
    errors.push({ field: "name", message: "Valid name is required" });
  }

  if (
    typeof email !== "string" ||
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ||
    email.length > 255
  ) {
    errors.push({ field: "email", message: "Valid email is required" });
  }

  if (typeof password !== "string" || !password) {
    errors.push({ field: "password", message: "Password is required" });
  }

  const userRole = role === undefined ? "attendee" : role;

  if (userRole !== "attendee" && userRole !== "organizer") {
    errors.push({
      field: "role",
      message: "Role must be attendee or organizer",
    });
  }

  if (errors.length > 0) {
    throw new AppError("Validation Error", 400, errors);
  }

  const user = await registerUser({
    name: name.trim(),
    email: email.trim().toLowerCase(),
    password,
    role: userRole,
  });

  res.status(201).json({
    success: true,
    message: "User registered successfully",
    data: user,
  });
};

export const login = async (req: Request, res: Response) => {
  const { email, password } = req.body || {};

  const errors: { field: string; message: string }[] = [];

  if (
    typeof email !== "string" ||
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
  ) {
    errors.push({ field: "email", message: "Valid email is required" });
  }

  if (typeof password !== "string" || !password) {
    errors.push({ field: "password", message: "Password is required" });
  }

  if (errors.length > 0) {
    throw new AppError("Validation Error", 400, errors);
  }

  const result = await loginUser(email.trim().toLowerCase(), password);

  res.status(200).json({
    success: true,
    message: "Login successful",
    data: result,
  });
};