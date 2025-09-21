import {Request,Response,NextFunction} from "express"
import { Activity } from "../models/activity";
import {logger} from "../utils/logger";

// Log a new activity
export const logActivity = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    console.log("🔍 req.user in logActivity:", req.user);
    const { type, name, description, duration } = req.body;
    if (!type || !name || !duration) {
      return res
        .status(400)
        .json({ message: "Type, name, and duration are required" });
    }
    // Get userId from req.user set by auth middleware

    const userId = req.user?._id;
     console.log("✅ req.user:", req.user);
    console.log("✅ Creating activity for user:", userId);



    if(!userId){
      return res.status(401).json({message:"user not authenticated"}); 
    }
    const activity = new Activity({
        type,
        name,
        description,
        duration,
        timestamp: new Date(),
    });
    await activity.save();
    logger.info(`Activity logged for user ${userId}`);
    res.status(201).json({
        success:true,
        data:activity,

    });
    } catch (error) {
        next(error);
  }
};