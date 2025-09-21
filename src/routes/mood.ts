import express from "express";
import {auth} from "../middleware/auth"
import { createMood } from "../controllers/moodController"

const router = express.Router();

router.use(auth);

// POST /api/mood/create
router.post("/", createMood);

export default router;
