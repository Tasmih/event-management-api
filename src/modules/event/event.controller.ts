import { Request, Response } from "express";
import { createEvent,getAllEvents,getEventById } from "./event.service.js";
import { AppError } from "../../utils/app-error.js";


//create event controller

export const createEventController = async (req: Request, res: Response) => {
  const {
    title,
    description,
    category,
    date,
    location,
    total_seats,
    price
  } = req.body || {};

  const errors: { field: string; message: string }[] = [];

  if (typeof title !== "string" || !title.trim()) {
    errors.push({ field: "title", message: "Title is required" });
  }

  if (typeof description !== "string" || !description.trim()) {
    errors.push({ field: "description", message: "Description is required" });
  }

  if (typeof category !== "string" || !category.trim()) {
    errors.push({ field: "category", message: "Category is required" });
  }

  if (typeof date !== "string" || isNaN(Date.parse(date)) || new Date(date) <= new Date()) {
    errors.push({ field: "date", message: "Valid future date is required" });
  }

  if (typeof location !== "string" || !location.trim()) {
    errors.push({ field: "location", message: "Location is required" });
  }

  if (!Number.isInteger(total_seats) || total_seats <= 0) {
    errors.push({ field: "total_seats", message: "Total seats must be a positive number" });
  }

  if (typeof price !== "number" || price < 0) {
    errors.push({ field: "price", message: "Price must be zero or more" });
  }

  if (errors.length > 0) {
    throw new AppError("Validation Error", 400, errors);
  }

  const event = await createEvent(
    {
      title: title.trim(),
      description: description.trim(),
      category: category.trim(),
      date,
      location: location.trim(),
      total_seats,
      price
    },
    req.user!.id
  );

  res.status(201).json({
    success: true,
    message: "Event created successfully",
    data: event
  });
};


//get all events controller
export const getAllEventsController = async (req: Request, res: Response) => {
  const events = await getAllEvents();

  res.status(200).json({
    success: true,
    message: "Events retrieved successfully",
    data: events
  });
};


// get event by id controller

export const getEventByIdController = async (req: Request, res: Response) => {
  const id = Number(req.params.id);

  if (!Number.isInteger(id) || id <= 0) {
    throw new AppError("Invalid event ID", 400);
  }

  const event = await getEventById(id);

  if (!event) {
    throw new AppError("Event not found", 404);
  }

  res.status(200).json({
    success: true,
    message: "Event retrieved successfully",
    data: event
  });
};
