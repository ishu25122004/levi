import { Router } from "express";
import {
  createAppointment,
  getAppointments,
  getAppointmentById,
  deleteAppointment,
} from "../controllers/appointmentController";
import { auth } from "../middleware/auth";

const router = Router();

// Only logged-in users can access these routes
router.post("/", auth, createAppointment);
router.get("/", auth, getAppointments);
router.get("/:id", auth, getAppointmentById);
router.delete("/:id", auth, deleteAppointment);

export default router;
