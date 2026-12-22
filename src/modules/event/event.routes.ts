import { Router } from "express";
import { getAllEventsController, createEventController } from "./event.controller.js";
import { authenticate, authorizeRole } from "../../middleware/auth.middleware.js";

const router = Router();

router.get("/", getAllEventsController);

router.post(
  "/",
  authenticate,
  authorizeRole("organizer"),
  createEventController
);

export default router;

