import express from "express";
import {auth} from "../middleware/auth"
import { logActivity } from "../controllers/activityController";


const router = express.Router();

//router.use(auth);

// POST /api/activity/ (fails with 500 error)
router.post("/activity",auth , logActivity);
export default router;