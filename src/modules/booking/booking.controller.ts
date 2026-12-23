import { Request, Response } from "express";
import { createBooking, getUserBookings,cancelBooking } from "./booking.service.js";
import { AppError } from "../../utils/app-error.js";


//create booking controller
export const createBookingController = async (
  req: Request,
  res: Response
) => {
  const { event_id, tickets_booked } = req.body || {};

  const errors: { field: string; message: string }[] = [];

  if (!Number.isInteger(event_id) || event_id <= 0) {
    errors.push({
      field: "event_id",
      message: "Valid event ID is required"
    });
  }

  if (!Number.isInteger(tickets_booked) || tickets_booked <= 0) {
    errors.push({
      field: "tickets_booked",
      message: "Tickets booked must be a positive number"
    });
  }

  if (errors.length > 0) {
    throw new AppError("Validation Error", 400, errors);
  }

  const booking = await createBooking(
    event_id,
    req.user!.id,
    tickets_booked
  );

  res.status(201).json({
    success: true,
    message: "Tickets booked successfully",
    data: booking
  });
};

//get user bookings controller
export const getUserBookingsController = async (
  req: Request,
  res: Response
) => {
  const bookings = await getUserBookings(req.user!.id);

  res.status(200).json({
    success: true,
    message: "Bookings retrieved successfully",
    data: bookings
  });
};


//cancel booking controller
export const cancelBookingController = async (
  req: Request,
  res: Response
) => {
  const id = Number(req.params.id);

  if (!Number.isInteger(id) || id <= 0) {
    throw new AppError("Invalid booking ID", 400);
  }

  const booking = await cancelBooking(id, req.user!.id);

  res.status(200).json({
    success: true,
    message: "Booking cancelled successfully",
    data: booking
  });
};