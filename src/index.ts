import dotenv from "dotenv";
dotenv.config();
import express, { Request, Response } from "express";
import {serve} from "inngest/express";
import { inngest} from "./inngest/index";
import {functions as inngestFunctions } from "./inngest/functions";
import { logger } from "./utils/logger";
import {connectDB} from "./utils/db";
import cors from "cors";
import helmet from "helmet";
import morgan from "morgan";
import authRoutes from "./routes/auth";
import appointmentRoutes from "./routes/appointment";
import dailyEntryRoutes from "./routes/DailyEntry";
import { errorHandler } from "./middleware/errorHandler";
import ChatRouter from "./routes/chat";
import moodRouter from "./routes/mood";
import activityRoutes from "./routes/activity";
import cookieParser from "cookie-parser";

const app = express();
//middleware
app.use(cors());
app.use(helmet());
app.use(morgan("dev"));

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

app.use(
    "/api/inngest",
    serve({client:inngest,functions:inngestFunctions})
);

app.get("/",(req:Request,res:Response) => {
    res.send("hello world!")
});
app.get("/api/chat",(req:Request,res:Response) =>{
    res.send("Hi,how may help you today")
});

//routes
app.use("/auth",authRoutes);
app.use("/chat",ChatRouter);
app.use("/api/mood",moodRouter);
app.use("/api",activityRoutes);
app.use("/api/appointments", appointmentRoutes);
app.use("/api/daily-entries", dailyEntryRoutes);

//error handler
app.use(errorHandler);


const startServer = async ()=>{
    try{
        await connectDB()
        const PORT = process.env.PORT || 3001;
        app.listen(PORT,()=>{
            logger.info(`server is running on port ${PORT}`);
            logger.info(
                `Inngest endpoint available at http://localhost:${PORT}/api/inngest`
            );
        });
    } catch (error){
        logger.error("failed to start server:",error);
        process.exit(1);
    }
};
startServer();
//app.listen(PORT, () => {
  //  console.log(`server is running on port  ${PORT}`);
//});