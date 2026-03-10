import { Schema, model } from "mongoose";
import { type IHabit } from "../../shared/types/habit.js";

const habitSchema = new Schema<IHabit>(
  {
    userId: {
      type: Schema.Types.ObjectId as any,
      ref: "User",
      required: true,
      index: true,
    },
    title: {
      type: String,
      required: true,
      trim: true,
    },
    frequency: {
      type: Schema.Types.Mixed,
      required: true,
      default: "daily",
    },
  },
  { timestamps: true },
);

export const HabitModel = model<IHabit>("Habit", habitSchema);
