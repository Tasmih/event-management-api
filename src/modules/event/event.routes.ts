import { Router } from "express";
import { createEventController } from "./event.controller.js";
import { authenticate, authorizeRole } from "../../middleware/auth.middleware.js";

const router = Router();

router.post(
  "/",
  authenticate,
  authorizeRole("organizer"),
  createEventController
);

export default router;