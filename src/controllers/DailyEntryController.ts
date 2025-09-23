import { Request, Response } from "express";
import { DailyEntry } from "../models/DailyEntry";

interface AuthRequest extends Request {
  user?: any;
}

// Add a new daily entry
export const addEntry = async (req: AuthRequest, res: Response) => {
  try {
    const { date, sleepHours, stressLevel, notes } = req.body;
    if (!req.user) return res.status(401).json({ message: "Unauthorized" });

    const entry = new DailyEntry({
      user: req.user._id,
      date: new Date(date),
      sleepHours,
      stressLevel,
      notes,
    });

    await entry.save();
    res.status(201).json(entry);
  } catch (err: any) {
    res.status(500).json({ message: err.message });
  }
};

// Get all entries of logged-in user
export const getEntries = async (req: AuthRequest, res: Response) => {
  try {
    if (!req.user) return res.status(401).json({ message: "Unauthorized" });
    const entries = await DailyEntry.find({ user: req.user._id }).sort({ date: 1 });
    res.json(entries);
  } catch (err: any) {
    res.status(500).json({ message: err.message });
  }
};

// Get average sleep and stress
export const getAverages = async (req: AuthRequest, res: Response) => {
  try {
    if (!req.user) return res.status(401).json({ message: "Unauthorized" });

    const entries = await DailyEntry.find({ user: req.user._id });

    if (!entries.length) return res.json({ avgSleep: 0, avgStress: 0 });

    const totalSleep = entries.reduce((acc, e) => acc + e.sleepHours, 0);
    const totalStress = entries.reduce((acc, e) => acc + e.stressLevel, 0);

    const avgSleep = totalSleep / entries.length;
    const avgStress = totalStress / entries.length;

    res.json({ avgSleep, avgStress, totalEntries: entries.length });
  } catch (err: any) {
    res.status(500).json({ message: err.message });
  }
};
