"use client";

import { useTheme } from "@/context/ThemeContext";
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const SHOW_TOGGLE_THRESHOLD = 4750;

export default function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();
  // Prevent hydration mismatch by only rendering after mount
  const [mounted, setMounted] = useState(false);
  const [showToggle, setShowToggle] = useState(false);

  useEffect(() => {
    setMounted(true);
    
    const handleScroll = () => {
      setShowToggle(window.scrollY > SHOW_TOGGLE_THRESHOLD);
    };
    
    window.addEventListener("scroll", handleScroll);
    handleScroll();
    
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  if (!mounted) {
    return null;
  }

  return (
    <AnimatePresence>
      {showToggle && (
        <motion.button
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.8 }}
          transition={{ duration: 0.6 }}
          onClick={toggleTheme}
          className={"fixed top-4 right-4 z-50 p-3 rounded-full transition-all duration-300 ease-in-out backdrop-blur-md border border-white/20 shadow-lg " + (theme === "dark" ? "bg-white/10 hover:bg-white/20 text-white" : "bg-black/10 hover:bg-black/20 text-black border-black/20")}
          aria-label="Toggle Theme"
        >
          {theme === "dark" ? (
            <span className="text-xl">☀️</span>
          ) : (
            <span className="text-xl">🌙</span>
          )}
        </motion.button>
      )}
    </AnimatePresence>
  );
}
