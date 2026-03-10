import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Sparkles } from "lucide-react";

interface CreateHabitModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: () => void;
}

export const CreateHabitModal = ({
  isOpen,
  onClose,
  onSuccess,
}: CreateHabitModalProps) => {
  const [title, setTitle] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || isSubmitting) return;

    setIsSubmitting(true);
    const token = localStorage.getItem("token");

    try {
      const res = await fetch("/api/habits", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          title: title.trim(),
          frequency: "daily",
        }),
      });

      if (res.ok) {
        setTitle("");
        onSuccess();
        onClose();
      }
    } catch (error) {
      console.error("Failed to create habit:", error);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        // Wrapper to center the modal on the screen
        <div className="fixed inset-0 flex items-center justify-center z-50 p-4">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/40 backdrop-blur-md"
          />

          {/* Centered Floating Card */}
          <motion.div
            initial={{ scale: 0.9, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.9, opacity: 0, y: 20 }}
            transition={{ type: "spring", damping: 25, stiffness: 300 }}
            className="relative w-full max-w-lg bg-white rounded-[2.5rem] p-10 shadow-2xl z-50"
          >
            <div className="flex justify-between items-center mb-10">
              <div className="flex items-center gap-2 text-blue-600">
                <Sparkles size={20} />
                <h2 className="text-xl font-bold tracking-tight text-slate-900">
                  New Habit
                </h2>
              </div>
              <button
                onClick={onClose}
                className="p-2 bg-slate-50 text-slate-400 hover:text-slate-900 hover:bg-slate-100 rounded-full transition-all"
              >
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-8">
              <div className="space-y-2">
                <label className="text-[10px] font-bold uppercase tracking-[0.25em] text-slate-400 ml-1">
                  What is your goal?
                </label>
                <motion.input
                  autoFocus
                  className="w-full text-3xl font-bold border-none outline-none placeholder:text-slate-100 text-slate-900 bg-transparent"
                  placeholder="Drink Water"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                />
              </div>

              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                disabled={!title.trim() || isSubmitting}
                className={`w-full py-5 rounded-3xl font-bold text-lg transition-all shadow-xl ${
                  title.trim()
                    ? "bg-black text-white shadow-black/10 hover:bg-slate-800"
                    : "bg-slate-100 text-slate-300 cursor-not-allowed shadow-none"
                }`}
              >
                {isSubmitting ? "Creating..." : "Create Habit"}
              </motion.button>
            </form>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
