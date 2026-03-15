"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface OrderModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const COLORS = [
  { name: "Black", hex: "#1c1c1e" },
  { name: "Gray", hex: "#8e8e93" },
  { name: "Green", hex: "#34c759" },
  { name: "Purple", hex: "#af52de" },
  { name: "Sky Blue", hex: "#32ade6" },
  { name: "White", hex: "#f2f2f7" },
];

export default function OrderModal({ isOpen, onClose }: OrderModalProps) {
  const [selectedColor, setSelectedColor] = useState(COLORS[0].name);
  const [selectedStorage, setSelectedStorage] = useState<"256GB" | "512GB">("256GB");
  const [quantity, setQuantity] = useState(1);
  const [showToast, setShowToast] = useState(false);

  // Reset states when modal opens
  useEffect(() => {
    if (isOpen) {
      setSelectedColor(COLORS[0].name);
      setSelectedStorage("256GB");
      setQuantity(1);
      setShowToast(false);
    }
  }, [isOpen]);

  // Handle toast lifecycle
  const handleAddToCart = () => {
    setShowToast(true);
    setTimeout(() => {
      setShowToast(false);
      onClose();
    }, 3000);
  };

  const basePrice = selectedStorage === "256GB" ? 82900 : 99900;
  const totalPrice = basePrice * quantity;
  const formattedPrice = totalPrice.toLocaleString("en-IN");

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[60] flex items-start justify-center pt-24 px-4 sm:pt-32">
          {/* Overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
          />

          {/* Modal Panel */}
          <motion.div
            initial={{ scale: 0.95, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.95, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="relative w-full max-w-lg bg-white dark:bg-zinc-900 border border-black/10 dark:border-white/10 rounded-3xl p-8 shadow-2xl z-10 text-black dark:text-white"
          >
            {/* Header */}
            <div className="flex items-center justify-between mb-8">
              <h2 className="text-2xl font-bold">Order iPhone 17</h2>
              <button
                onClick={onClose}
                className="text-black/50 hover:text-black dark:text-white/50 dark:hover:text-white transition-colors"
                aria-label="Close modal"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M18 6 6 18" />
                  <path d="m6 6 12 12" />
                </svg>
              </button>
            </div>

            {/* Content Body */}
            <div className="flex flex-col gap-8">
              {/* Color Selector */}
              <div className="flex flex-col gap-3">
                <span className="font-medium text-sm">Choose your colour</span>
                <div className="flex flex-row gap-3">
                  {COLORS.map((color) => (
                    <button
                      key={color.name}
                      onClick={() => setSelectedColor(color.name)}
                      className={`w-10 h-10 rounded-full border border-black/10 dark:border-white/10 transition-all ${
                        selectedColor === color.name
                          ? "ring-2 ring-offset-2 ring-blue-500 dark:ring-offset-zinc-900 ring-offset-white"
                          : "hover:scale-110"
                      }`}
                      style={{ backgroundColor: color.hex }}
                      aria-label={color.name}
                    />
                  ))}
                </div>
                <span className="text-sm text-black/60 dark:text-white/60">
                  {selectedColor}
                </span>
              </div>

              {/* Storage Selector */}
              <div className="flex flex-col gap-3">
                <span className="font-medium text-sm">Select storage</span>
                <div className="flex flex-row gap-3">
                  {(["256GB", "512GB"] as const).map((storage) => (
                    <button
                      key={storage}
                      onClick={() => setSelectedStorage(storage)}
                      className={`px-6 py-2 rounded-full font-medium transition-all ${
                        selectedStorage === storage
                          ? "bg-blue-500 text-white border-transparent"
                          : "border border-black/20 dark:border-white/20 text-black/70 dark:text-white/70 hover:bg-black/5 dark:hover:bg-white/5"
                      }`}
                    >
                      {storage}
                    </button>
                  ))}
                </div>
              </div>

              {/* Quantity Selector */}
              <div className="flex flex-col gap-3">
                <span className="font-medium text-sm">Quantity</span>
                <div className="flex flex-row items-center justify-between w-[120px] rounded-full border border-black/20 dark:border-white/20 px-4 py-2">
                  <button
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    disabled={quantity <= 1}
                    className="text-xl disabled:opacity-30 transition-opacity flex items-center justify-center w-6 h-6 hover:text-blue-500"
                  >
                    &minus;
                  </button>
                  <span className="font-semibold text-lg">{quantity}</span>
                  <button
                    onClick={() => setQuantity((q) => Math.min(10, q + 1))}
                    disabled={quantity >= 10}
                    className="text-xl disabled:opacity-30 transition-opacity flex items-center justify-center w-6 h-6 hover:text-blue-500"
                  >
                    &#43;
                  </button>
                </div>
              </div>

              {/* Price & Submit */}
              <div className="flex flex-col gap-4 mt-4">
                <div className="flex justify-between items-center">
                  <span className="text-lg font-medium text-black/60 dark:text-white/60">
                    Total:
                  </span>
                  <span className="text-2xl font-bold">₹{formattedPrice}</span>
                </div>

                <div className="relative">
                  <button
                    onClick={handleAddToCart}
                    className="w-full bg-blue-500 hover:bg-blue-600 text-white rounded-full py-4 font-semibold text-lg transition-all"
                  >
                    Add to Bag
                  </button>

                  {/* Toast Message */}
                  <AnimatePresence>
                    {showToast && (
                      <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 10 }}
                        className="absolute -top-14 left-1/2 -translate-x-1/2 bg-green-500 text-white px-6 py-2 rounded-full font-medium whitespace-nowrap shadow-lg flex items-center gap-2"
                      >
                        Added to Bag! 🎉
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}