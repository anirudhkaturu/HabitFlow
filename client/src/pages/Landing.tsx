import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { ArrowRight } from "lucide-react";

// Animation Variants for Orchestration
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.3,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30, scale: 0.98 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      type: "spring",
      stiffness: 80,
      damping: 15,
      mass: 1,
    } as const,
  },
};

export const Landing = () => {
  const navigate = useNavigate();

  return (
    <div className="relative h-screen w-full bg-[#fafafa] flex flex-col items-center justify-center p-6 overflow-hidden">
      {/* Dynamic Background Accents */}
      <motion.div
        animate={{
          scale: [1, 1.1, 1],
          x: [0, 30, 0],
          y: [0, -20, 0],
        }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-[-15%] left-[-10%] w-125 h-125 bg-blue-100/40 rounded-full blur-[100px]"
      />
      <motion.div
        animate={{
          scale: [1, 1.2, 1],
          x: [0, -40, 0],
          y: [0, 30, 0],
        }}
        transition={{
          duration: 12,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 1,
        }}
        className="absolute bottom-[-15%] right-[-10%] w-125 h-125 bg-purple-100/40 rounded-full blur-[100px]"
      />

      <motion.main
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="relative z-10 text-center max-w-2xl"
      >
        {/* Animated Logo with a slight wiggle */}
        <motion.div
          variants={itemVariants}
          whileHover={{ rotate: 10, scale: 1.05 }}
          className="mb-10 flex justify-center"
        >
          <div className="h-20 w-20 bg-black rounded-4xl flex items-center justify-center shadow-2xl shadow-black/20">
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
              className="h-8 w-8 border-[5px] border-white/90 rounded-full border-t-transparent"
            />
          </div>
        </motion.div>

        {/* Hero Text with Letter Spacing Animation */}
        <motion.h1
          variants={itemVariants}
          className="text-6xl md:text-7xl font-extrabold tracking-tight text-slate-900 mb-8 leading-[0.95]"
        >
          Master your <br />
          <span className="text-transparent bg-clip-text bg-linear-to-r from-blue-600 via-indigo-500 to-purple-600">
            daily habits.
          </span>
        </motion.h1>

        <motion.p
          variants={itemVariants}
          className="text-xl text-slate-500 mb-12 max-w-md mx-auto leading-relaxed font-medium"
        >
          A high-performance space to track progress and stay consistent.
        </motion.p>

        {/* Action Buttons with magnetic-like hover */}
        <motion.div
          variants={itemVariants}
          className="flex flex-col sm:flex-row gap-5 justify-center items-center"
        >
          <motion.button
            whileHover={{ scale: 1.03, y: -2 }}
            whileTap={{ scale: 0.97 }}
            onClick={() => navigate("/signup")}
            className="group px-10 py-5 bg-black text-white rounded-2xl font-bold flex items-center gap-3 transition-shadow hover:shadow-2xl hover:shadow-black/20"
          >
            Get Started
            <ArrowRight
              size={20}
              className="group-hover:translate-x-1 transition-transform"
            />
          </motion.button>

          <motion.button
            whileHover={{ backgroundColor: "rgba(255,255,255,1)", y: -2 }}
            whileTap={{ scale: 0.97 }}
            onClick={() => navigate("/login")}
            className="px-10 py-5 bg-white/50 backdrop-blur-md text-slate-900 border border-slate-200 rounded-2xl font-bold transition-all"
          >
            Login
          </motion.button>
        </motion.div>
      </motion.main>

      <motion.footer
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-10 text-[10px] text-slate-400 uppercase tracking-[0.4em] font-bold"
      >
        System Stable • 2026
      </motion.footer>
    </div>
  );
};
