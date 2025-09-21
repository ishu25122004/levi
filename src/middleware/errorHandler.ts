import {Request , Response, NextFunction} from "express";
import { logger } from "../utils/logger";
import { error } from "console";

export class AppError extends Error{
    statusCode:number;
    status:string;
    isOperational:boolean;

    constructor(message:string,statusCode:number){
        super(message);
        this.statusCode = statusCode;
        this.status = `${statusCode}`.startsWith("4") ? "fail" : "error";
        this.isOperational = true;

        Error.captureStackTrace(this, this.constructor);
    }
}
export const errorHandler = (err:AppError, req:Request, res:Response, next:NextFunction) => {
    if(err instanceof AppError){
        return res.status(err.statusCode).json({
            status:err.status,
            message:err.message
        });
    }
    //log unexpected errors
    logger.error("Unexpected error:", err);
    //send generic error
    return res.status(500).json({
        status:"error",
        message:"Something went wrong",
        console: console.log(err)
    });
};

