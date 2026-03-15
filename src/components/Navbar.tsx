"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import OrderModal from "./OrderModal";

export default function Navbar() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <>
      <div className="fixed top-[20px] left-0 right-0 w-full flex justify-center z-50 pointer-events-none">
        <motion.nav
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="pointer-events-auto w-[90%] sm:w-auto min-w-[280px] max-w-[500px] py-2 sm:py-3 px-5 sm:px-8 rounded-full backdrop-blur-xl bg-black/10 dark:bg-white/10 border border-black/10 dark:border-white/20 text-black dark:text-white shadow-[0_8px_32px_rgba(0,0,0,0.2)] flex flex-row items-center justify-between gap-4 sm:gap-8"
        >
          <span className="font-semibold text-xs sm:text-sm tracking-widest uppercase">
            iPhone 17
          </span>

          <button
            onClick={() => setIsModalOpen(true)}
            className="bg-blue-500 hover:bg-blue-600 text-white text-xs sm:text-sm font-medium px-4 sm:px-5 py-1.5 rounded-full transition-all whitespace-nowrap"
          >
            Order
          </button>
        </motion.nav>
      </div>

      <OrderModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </>
  );
}
