import {Router} from "express"
const router = Router();
import { register , login , logout } from "../controllers/AuthController";

//middleware for auth
import {auth} from "../middleware/auth"

// POST /auth/register
router.post("/register", register);

// POST /auth/login
router.post("/login", login);

// POST /auth/logout
router.post("/logout", logout);

// GET /auth/me
router.get("/me", auth, (req, res) => {
  res.json({ user: req.user });
});

export default router;