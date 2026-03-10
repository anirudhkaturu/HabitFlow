import type { Response } from "express";
import { HabitModel } from "../models/Habit.js";
import type { AuthRequest } from "../middleware/auth.middleware.js";
import { RecordModel } from "../models/Record.js";

/**
 * GET /api/habits
 * Fetch all habits with their completion status for today
 */
export const getHabits = async (req: AuthRequest, res: Response) => {
  try {
    const userId = req.user?.userId;

    if (!userId) {
      return res.status(401).json({ message: "Unauthorized: User ID missing" });
    }

    // 1. Setup Date Ranges
    const now = new Date();
    const today = now.toISOString().split("T")[0]!;

    // Calculate 7 days ago (Start of the weekly window)
    const sevenDaysAgoDate = new Date();
    sevenDaysAgoDate.setDate(now.getDate() - 7);
    const sevenDaysAgo = sevenDaysAgoDate.toISOString().split("T")[0]!;

    // 2. Fetch habits and the last 7 days of records in parallel
    const [habits, recentRecords] = await Promise.all([
      HabitModel.find({ userId }),
      RecordModel.find({
        userId,
        date: { $gte: sevenDaysAgo }, // Fetch anything from the last 7 days to now
      }),
    ]);

    // 3. Map status and history
    const habitsWithStatus = habits.map((habit) => {
      const habitIdStr = habit._id.toString();

      // Filter records belonging specifically to this habit
      const habitHistory = recentRecords.filter(
        (record) => record.habitId.toString() === habitIdStr,
      );

      // Check specifically if today is completed for the main toggle
      const isCompleted = habitHistory.some((record) => record.date === today);

      return {
        ...habit.toObject(),
        isCompleted,
        // Return just the dates for the heatmap component to consume
        history: habitHistory.map((record) => record.date),
      };
    });

    res.status(200).json(habitsWithStatus);
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
};

/**
 * POST /api/habits
 * Create a new habit for the logged-in user
 */
export const createHabit = async (req: AuthRequest, res: Response) => {
  try {
    const { title, frequency } = req.body;
    const userId = req.user?.userId;

    // TypeScript Guard
    if (!userId) {
      return res.status(401).json({ message: "Unauthorized: User ID missing" });
    }

    const newHabit = await HabitModel.create({
      userId, // Type is now narrowed to 'string'
      title,
      frequency: frequency || "daily",
    });

    res.status(201).json(newHabit);
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
};

export const deleteHabit = async (req: AuthRequest, res: Response) => {
  try {
    const { id } = req.params;
    const userId = req.user?.userId;

    // 1. Validation Guard: Ensure IDs exist before querying
    if (!id || !userId) {
      return res.status(400).json({
        message: "Missing habit ID or user authentication",
      });
    }

    // 2. Query with explicit typing to satisfy strict TS rules
    const habit = await HabitModel.findOneAndDelete({
      _id: id,
      userId: userId,
    });

    if (!habit) {
      return res
        .status(404)
        .json({ message: "Habit not found or unauthorized" });
    }

    res.status(200).json({ message: "Habit deleted successfully" });
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
};

export const toggleHabit = async (req: AuthRequest, res: Response) => {
  try {
    const { id } = req.params;
    const userId = req.user?.userId;

    if (typeof id !== "string" || !userId) {
      return res
        .status(400)
        .json({ message: "Invalid habit ID or unauthorized" });
    }

    const today: string = new Date().toISOString().split("T")[0]!;

    // 1. Check for existing record
    const existingRecord = await RecordModel.findOne({
      habitId: id,
      userId: userId,
      date: today,
    });

    if (existingRecord) {
      await RecordModel.findByIdAndDelete(existingRecord._id);
    } else {
      await RecordModel.create({
        habitId: id,
        userId: userId,
        date: today,
      });
    }

    // 2. Fetch the UPDATED 7-day history for this specific habit
    const sevenDaysAgoDate = new Date();
    sevenDaysAgoDate.setDate(new Date().getDate() - 7);
    const sevenDaysAgo = sevenDaysAgoDate.toISOString().split("T")[0]!;

    const updatedHistory = await RecordModel.find({
      habitId: id,
      userId: userId,
      date: { $gte: sevenDaysAgo },
    }).select("date");

    // 3. Return the new status AND the new history array
    return res.status(200).json({
      completed: !existingRecord,
      history: updatedHistory.map((h) => h.date),
    });
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
};
