import { Request, Response } from "express";
import { createEvent,getAllEvents,getEventById, updateEvent ,deleteEvent} from "./event.service.js";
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


//update event controller
export const updateEventController = async (
  req: Request,
  res: Response
) => {
  const id = Number(req.params.id);

  if (!Number.isInteger(id) || id <= 0) {
    throw new AppError("Invalid event ID", 400);
  }

const userId = req.user!.id;
  const body = req.body;

if (!body || typeof body !== "object" || Array.isArray(body)) {
  throw new AppError("Invalid request body", 400);
}

const allowedFields = [
  "title",
  "description",
  "category",
  "date",
  "location",
  "total_seats",
  "price"
];

const fields = Object.keys(body);

if (fields.length === 0 || fields.some(field => !allowedFields.includes(field))) {
  throw new AppError("Invalid update data", 400);
}

if (
  ("title" in body && (typeof body.title !== "string" || !body.title.trim())) ||
  ("description" in body && (typeof body.description !== "string" || !body.description.trim())) ||
  ("category" in body && (typeof body.category !== "string" || !body.category.trim())) ||
  ("location" in body && (typeof body.location !== "string" || !body.location.trim())) ||
  ("total_seats" in body && (!Number.isInteger(body.total_seats) || body.total_seats <= 0)) ||
  ("price" in body && (typeof body.price !== "number" || body.price < 0)) ||
 ("date" in body && (typeof body.date !== "string" ||isNaN(Date.parse(body.date)) ||
   new Date(body.date) <= new Date()))
) {
  throw new AppError("Invalid update data", 400);
}

  const updatedEvent = await updateEvent(id, userId, req.body);

  res.status(200).json({
    success: true,
    message: "Event updated successfully",
    data: updatedEvent
  });
};


//delete event controller
export const deleteEventController = async (
  req: Request,
  res: Response
) => {
  const id = Number(req.params.id);

  if (!Number.isInteger(id) || id <= 0) {
    throw new AppError("Invalid event ID", 400);
  }

  await deleteEvent(id, req.user!.id, req.user!.role);

  res.status(200).json({
    success: true,
    message: "Event deleted successfully",
    data: null
  });
};
