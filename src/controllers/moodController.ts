import {Request, Response,NextFunction} from "express"
import { Mood } from "../models/mood";
import {logger} from "../utils/logger";

export const createMood = async (
  req: Request,
  res: Response,
    next: NextFunction
) => {
  try {
    const { score,note,contest,activities } = req.body;
    const userId = req.user?._id;

    if(!userId){
      return res.status(401).json({message:"user not authenticated"}); 
    }
    const mood = new Mood({
        userId,
        score,
        note,
        contest,
        activities,
        timestamp: new Date(),
    });
    await mood.save();
    logger.info(`Mood logged for user ${userId}`);
    res.status(201).json({
        success:true,
        data:mood,  
    });

    } catch (error) {
        next(error);
  }
};