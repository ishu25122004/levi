import { Request, Response } from "express";
import { Booking } from "../models/booking";

interface AuthRequest extends Request {
  user?: any;
}

export const createAppointment = async (req: AuthRequest, res: Response) => {
  try {
    const { service, doctor, date, time, patientDetails } = req.body;

    if (!service || !doctor || !date || !time || !patientDetails) {
      return res.status(400).json({ message: "Missing required fields" });
    }

    if (!req.user) {
      return res.status(401).json({ message: "You must be logged in to book an appointment." });
    }

    const bookingDate = new Date(date);

    const newBooking = new Booking({
      user: req.user._id,
      service,
      counsellor: doctor,
      date: bookingDate,
      time,
      patientDetails,
      day: bookingDate.toLocaleDateString("en-US", { weekday: "long" }),
      year: bookingDate.getFullYear(),
    });

    await newBooking.save();

    res.status(201).json({ message: "Appointment booked successfully", booking: newBooking });
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
};

export const getAppointments = async (req: AuthRequest, res: Response) => {
  try {
    if (!req.user) return res.status(401).json({ message: "Unauthorized" });
    const bookings = await Booking.find({ user: req.user._id });
    res.json(bookings);
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
};

export const getAppointmentById = async (req: AuthRequest, res: Response) => {
  try {
    const booking = await Booking.findById(req.params.id);
    if (!booking) return res.status(404).json({ message: "Appointment not found" });
    if (!req.user || booking.user.toString() !== req.user._id.toString())
      return res.status(401).json({ message: "Unauthorized" });
    res.json(booking);
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
};

export const deleteAppointment = async (req: AuthRequest, res: Response) => {
  try {
    const booking = await Booking.findById(req.params.id);
    if (!booking) return res.status(404).json({ message: "Appointment not found" });
    if (!req.user || booking.user.toString() !== req.user._id.toString())
      return res.status(401).json({ message: "Unauthorized" });

    // Updated line
    await booking.deleteOne(); // <-- use deleteOne instead of remove
    res.json({ message: "Appointment deleted successfully" });
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
};
