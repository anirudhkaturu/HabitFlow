import { motion } from "framer-motion";
import { CheckCircle2, Circle, Trash2 } from "lucide-react";
import { type IHabit } from "../../../shared/types/habit.js";
import { WeeklyHeatmap } from "./WeeklyHeatmap.js"; // 1. Make sure to import it!

interface HabitCardProps {
  // 2. Add 'history' to the habit type definition
  habit: IHabit & { isCompleted?: boolean; history?: string[] };
  index: number;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
}

export const HabitCard = ({
  habit,
  index,
  onToggle,
  onDelete,
}: HabitCardProps) => {
  const isDone = !!habit.isCompleted;

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{
        type: "spring",
        stiffness: 120,
        damping: 20,
        delay: index * 0.05,
      }}
      onClick={() => onToggle(habit._id!)}
      className={`group p-7 rounded-[2.5rem] border flex items-center justify-between transition-all cursor-pointer relative shadow-sm ${
        isDone
          ? "bg-green-50/60 border-green-200 shadow-none"
          : "bg-white border-slate-100 hover:border-slate-300 hover:shadow-md"
      }`}
    >
      <div className="flex items-center gap-6">
        <div
          className={`h-16 w-16 rounded-3xl flex items-center justify-center transition-all duration-300 ${
            isDone
              ? "bg-green-100 text-green-600"
              : "bg-slate-50 text-slate-300 group-hover:bg-blue-50 group-hover:text-blue-500"
          }`}
        >
          <Circle size={28} fill={isDone ? "currentColor" : "none"} />
        </div>
        <div>
          <h3
            className={`font-bold text-xl tracking-tight leading-none mb-2 transition-all ${
              isDone ? "text-green-900/40 line-through" : "text-slate-900"
            }`}
          >
            {habit.title}
          </h3>
          <p className="text-[10px] font-bold text-slate-400 uppercase tracking-[0.25em]">
            {isDone
              ? "Completed"
              : Array.isArray(habit.frequency)
                ? "Custom Schedule"
                : `${habit.frequency}`}
          </p>

          {/* 3. Render the Heatmap here */}
          <WeeklyHeatmap history={habit.history || []} />
        </div>
      </div>

      <div className="flex items-center gap-4">
        <button
          onClick={(e) => {
            e.stopPropagation();
            onDelete(habit._id!);
          }}
          className="opacity-0 group-hover:opacity-100 p-2 text-slate-300 hover:text-red-500 hover:bg-red-50 rounded-xl transition-all"
        >
          <Trash2 size={20} />
        </button>
        <CheckCircle2
          className={`transition-all duration-500 ${
            isDone
              ? "text-green-500 scale-110"
              : "text-slate-100 group-hover:text-slate-200"
          }`}
          size={40}
        />
      </div>
    </motion.div>
  );
};
