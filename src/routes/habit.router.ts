import { Router } from "express";
import { getHabits, createHabit, deleteHabit, toggleHabit } from "../controllers/habit.controller.js";
import { authenticate } from "../middleware/auth.middleware.js";

const router = Router();

// Ensure the user is logged in for all habit operations
router.use(authenticate);

router.get("/", getHabits); // GET /api/habits
router.post("/", createHabit); // POST /api/habits
router.delete("/:id", deleteHabit);
router.patch("/:id/toggle", toggleHabit);

export default router;
