import { Router } from "express";
import { getAllEventsController, createEventController, getEventByIdController,updateEventController ,deleteEventController} from "./event.controller.js";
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

router.delete(
  "/:id",
  authenticate,
  authorizeRole("organizer"),
  deleteEventController
);

export default router;

