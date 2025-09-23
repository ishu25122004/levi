import mongoose, { Document, Schema } from "mongoose";

export interface IDailyEntry extends Document {
  user: mongoose.Types.ObjectId; // Reference to User
  date: Date;
  sleepHours: number;
  stressLevel: number; // e.g., 1-10
  notes?: string;
}

const dailyEntrySchema: Schema = new Schema<IDailyEntry>(
  {
    user: { type: Schema.Types.ObjectId, ref: "User", required: true },
    date: { type: Date, required: true },
    sleepHours: { type: Number, required: true },
    stressLevel: { type: Number, required: true },
    notes: { type: String },
  },
  { timestamps: true }
);

export const DailyEntry = mongoose.model<IDailyEntry>("DailyEntry", dailyEntrySchema);
