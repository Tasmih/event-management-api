import { Router } from "express";
import { createBookingController } from "./booking.controller.js";
import { authenticate } from "../../middleware/auth.middleware.js";

const router = Router();

router.post(
  "/",
  authenticate,
  createBookingController
);

export default router;