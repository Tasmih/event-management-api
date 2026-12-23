import { Router } from "express";
import { getAllEventsController, createEventController, getEventByIdController,updateEventController } from "./event.controller.js";
import { authenticate, authorizeRole } from "../../middleware/auth.middleware.js";

const router = Router();

router.get("/", getAllEventsController);
router.get("/:id", getEventByIdController);

router.post(
  "/",
  authenticate,
  authorizeRole("organizer"),
  createEventController
);

router.patch(
  "/:id",
  authenticate,
  authorizeRole("organizer"),
  updateEventController
);

export default router;

