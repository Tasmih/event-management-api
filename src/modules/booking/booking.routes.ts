import { Router } from "express";
import { createBookingController, getUserBookingsController } from "./booking.controller.js";
import { authenticate } from "../../middleware/auth.middleware.js";

const router = Router();

router.post(
  "/",
  authenticate,
  createBookingController
);

router.get(
  "/",
  authenticate,
  getUserBookingsController
);

export default router;