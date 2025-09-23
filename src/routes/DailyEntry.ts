import { Router } from "express";
import { addEntry, getEntries, getAverages } from "../controllers/DailyEntryController";
import { auth } from "../middleware/auth";

const router = Router();

router.post("/", auth, addEntry);
router.get("/", auth, getEntries);
router.get("/averages", auth, getAverages);

export default router;
