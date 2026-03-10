import { motion } from "framer-motion";

interface WeeklyHeatmapProps {
  history: string[];
}

export const WeeklyHeatmap = ({ history }: WeeklyHeatmapProps) => {
  const last7Days = Array.from({ length: 7 }).map((_, i) => {
    const d = new Date();
    d.setDate(d.getDate() - (6 - i));
    return d.toISOString().split("T")[0];
  });

  return (
    <div className="flex items-end gap-2 mt-5 p-1">
      {last7Days.map((date, i) => {
        const isCompleted = history.includes(date);
        const isToday = date === new Date().toISOString().split("T")[0];
        const dayName = new Date(date)
          .toLocaleDateString("en-US", {
            weekday: "short", // Changed to 'short' for better legibility (Mon, Tue)
          })
          .charAt(0);

        return (
          <div key={date} className="flex flex-col items-center gap-2">
            <motion.div
              initial={{ opacity: 0, y: 5 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.04 }}
              className={`relative h-5 w-5 rounded-md transition-all duration-500 border ${
                isCompleted
                  ? "bg-green-500 border-green-400 shadow-[0_0_15px_rgba(34,197,94,0.3)]"
                  : isToday
                    ? "bg-white border-slate-300 ring-2 ring-slate-100"
                    : "bg-slate-50 border-slate-100"
              }`}
            >
              {/* Subtle inner shine for completed days */}
              {isCompleted && (
                <div className="absolute inset-0 bg-white/20 rounded-[5px] pointer-events-none" />
              )}
            </motion.div>

            <span
              className={`text-[9px] font-bold uppercase tracking-widest ${
                isToday ? "text-slate-900" : "text-slate-300"
              }`}
            >
              {dayName}
            </span>
          </div>
        );
      })}
    </div>
  );
};
