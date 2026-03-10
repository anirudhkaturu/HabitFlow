import {
  BrowserRouter as Router,
  Routes,
  Route,
  useLocation,
} from "react-router-dom";
import { AnimatePresence } from "framer-motion";

// Pages (Ensure these are created in your pages folder)
import { Landing } from "./pages/Landing.js";
import {Login} from "./pages/Login.js";
import {Signup} from "./pages/Signup.js";
import {Dashboard} from "./pages/Dashboard.js";

// This wrapper allows us to use useLocation for page transitions
const AnimatedRoutes = () => {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<Landing />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/dashboard" element={<Dashboard />} />
      </Routes>
    </AnimatePresence>
  );
};

export const App = () => {
  return (
    <div className="antialiased font-sans selection:bg-indigo-100 selection:text-indigo-900">
      <Router>
        <AnimatedRoutes />
      </Router>
    </div>
  );
};
