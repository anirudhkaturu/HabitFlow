import { Schema, model } from "mongoose";
import { type IRecord } from "../../shared/types/record.js";

const recordSchema = new Schema<IRecord>(
  {
    habitId: {
      type: Schema.Types.ObjectId as any,
      ref: "Habit",
      required: true,
      index: true,
    },
    userId: {
      type: Schema.Types.ObjectId as any,
      ref: "User",
      required: true,
      index: true,
    },
    date: {
      type: String,
      required: true,
    },
  },
  { timestamps: true },
);

// index to ensure habit can only be checked off once a day
recordSchema.index({ habitId: 1, date: 1 }, { unique: true });

export const RecordModel = model<IRecord>("Record", recordSchema);
