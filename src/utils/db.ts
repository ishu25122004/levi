import mongoose from "mongoose";
import { logger } from "./logger";
import dotenv from "dotenv";

dotenv.config(); // Load variables from .env file



export const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI as string);
    logger.info("Connected to MongoDB Atlas");
  } catch (error) {
    logger.error("MongoDB connection error:", error);
    process.exit(1);
  }
};
