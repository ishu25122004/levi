import mongoose, { Document, Schema } from "mongoose";
import { Iuser } from "./user";

export interface IBooking extends Document {
  user: mongoose.Types.ObjectId | Iuser;
  service: {
    id: string;
    name: string;
    description?: string;
    duration?: number;
  };
  counsellor: {
    id: string;
    name: string;
    specialty?: string;
  };
  date: Date;
  time: string;
  patientDetails: {
    name: string;
    email: string;
    notes?: string;
  };
  day: string;
  year: number;
}

const bookingSchema: Schema = new Schema<IBooking>(
  {
    user: { type: Schema.Types.ObjectId, ref: "User", required: true },
    service: {
      id: { type: String, required: true },
      name: { type: String, required: true },
      description: { type: String },
      duration: { type: Number },
    },
    counsellor: {
      id: { type: String, required: true },
      name: { type: String, required: true },
      specialty: { type: String },
    },
    date: { type: Date, required: true },
    time: { type: String, required: true },
    patientDetails: {
      name: { type: String, required: true },
      email: { type: String, required: true },
      notes: { type: String },
    },
    day: { type: String, required: true },
    year: { type: Number, required: true },
  },
  { timestamps: true }
);

export const Booking = mongoose.model<IBooking>("Booking", bookingSchema);
