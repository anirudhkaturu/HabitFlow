import { useEffect, useState, useCallback, useRef } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Plus, LogOut, Loader2 } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { CreateHabitModal } from "../components/CreateHabitModal.js";
import { HabitCard } from "../components/HabitCard.js";
import { type IHabit } from "../../../shared/types/habit.js";

// Ensure the local type knows about the history array for the heatmap
interface DashboardHabit extends IHabit {
  isCompleted?: boolean;
  history?: string[];
}

export const Dashboard = () => {
  const [habits, setHabits] = useState<DashboardHabit[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const navigate = useNavigate();
  const isInitialMount = useRef(true);

  const fetchHabits = useCallback(async () => {
    const token = localStorage.getItem("token");
    if (!token) return navigate("/login");

    try {
      const res = await fetch("/api/habits", {
        headers: { Authorization: `Bearer ${token}` },
      });
      if (res.ok) {
        const data = await res.json();
        setHabits(data);
      }
    } catch (error) {
      console.error("Fetch habits failed:", error);
    } finally {
      setIsLoading(false);
    }
  }, [navigate]);

  useEffect(() => {
    if (isInitialMount.current) {
      fetchHabits();
      isInitialMount.current = false;
    }
  }, [fetchHabits]);

  const handleToggle = async (habitId: string) => {
    const token = localStorage.getItem("token");
    const today = new Date().toISOString().split("T")[0];

    // 1. OPTIMISTIC UPDATE
    // We update history and isCompleted immediately so the UI (and heatmap) feels instant
    setHabits((prev) =>
      prev.map((h) => {
        if (h._id === habitId) {
          const currentlyDone = !!h.isCompleted;
          // Add or remove today's date from the local history array
          const newHistory = currentlyDone
            ? (h.history || []).filter((date) => date !== today)
            : [...(h.history || []), today];

          return { ...h, isCompleted: !currentlyDone, history: newHistory };
        }
        return h;
      }),
    );

    try {
      const res = await fetch(`/api/habits/${habitId}/toggle`, {
        method: "PATCH",
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
      });

      if (res.ok) {
        const data = await res.json();
        // 2. SERVER SYNC
        // We use the 'history' and 'completed' status returned by your updated controller
        setHabits((prev) =>
          prev.map((h) =>
            h._id === habitId
              ? { ...h, isCompleted: data.completed, history: data.history }
              : h,
          ),
        );
      } else {
        // Rollback if server fails
        fetchHabits();
      }
    } catch (error) {
      console.error("Toggle failed:", error);
      fetchHabits(); // Rollback on network error
    }
  };

  const handleDelete = async (id: string) => {
    if (!window.confirm("Are you sure you want to delete this habit?")) return;
    const token = localStorage.getItem("token");
    try {
      const res = await fetch(`/api/habits/${id}`, {
        method: "DELETE",
        headers: { Authorization: `Bearer ${token}` },
      });
      if (res.ok) setHabits((prev) => prev.filter((h) => h._id !== id));
    } catch (error) {
      console.error("Delete habit failed:", error);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/");
  };

  return (
    <div className="h-screen w-full bg-[#fafafa] flex flex-col overflow-hidden font-sans text-slate-900">
      <header className="px-8 py-6 flex justify-between items-center bg-white/80 backdrop-blur-md border-b border-slate-100 sticky top-0 z-20">
        <div className="flex items-center gap-3">
          <div className="h-10 w-10 bg-black rounded-xl flex items-center justify-center text-white font-bold">
            H
          </div>
          <h1 className="text-xl font-bold tracking-tighter">HabitFlow</h1>
        </div>
        <div className="flex items-center gap-4">
          <button
            onClick={() => setIsModalOpen(true)}
            className="flex items-center gap-2 bg-black text-white px-5 py-2.5 rounded-2xl font-bold hover:bg-slate-800 transition-colors"
          >
            <Plus size={18} /> <span>New Habit</span>
          </button>
          <button
            onClick={handleLogout}
            className="p-2 text-slate-300 hover:text-red-500 transition-colors"
          >
            <LogOut size={20} />
          </button>
        </div>
      </header>

      <main className="flex-1 overflow-y-auto p-8">
        <div className="max-w-3xl mx-auto">
          <header className="mb-12">
            <h2 className="text-4xl font-extrabold tracking-tight">Today</h2>
            <p className="text-slate-500 font-medium">Consistency is key.</p>
          </header>

          {isLoading ? (
            <div className="flex justify-center py-20">
              <Loader2 className="animate-spin text-slate-200" size={40} />
            </div>
          ) : (
            <div className="grid gap-5 pb-10">
              <AnimatePresence mode="popLayout">
                {habits.length === 0 ? (
                  <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="text-center py-20 text-slate-400 font-medium"
                  >
                    No habits yet. Start by creating one!
                  </motion.p>
                ) : (
                  habits.map((habit, index) => (
                    <HabitCard
                      key={habit._id}
                      habit={habit}
                      index={index}
                      onToggle={handleToggle}
                      onDelete={handleDelete}
                    />
                  ))
                )}
              </AnimatePresence>
            </div>
          )}
        </div>
      </main>

      <CreateHabitModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSuccess={fetchHabits}
      />
    </div>
  );
};
