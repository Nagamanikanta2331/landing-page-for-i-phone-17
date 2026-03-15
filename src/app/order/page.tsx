"use client";

import { useState, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Image from "next/image";
import { motion } from "framer-motion";
import Navbar from "@/components/Navbar";

type iPhoneColor = "black" | "gray" | "green" | "purple" | "sky_blue" | "white";
type StorageTier = "256GB" | "512GB";

const COLORS = [
  { id: "black", label: "Black", hex: "#1c1c1e", glow: "rgba(100,100,100,0.3)" },
  { id: "gray", label: "Gray", hex: "#8e8e93", glow: "rgba(142,142,147,0.3)" },
  { id: "green", label: "Green", hex: "#a8c97f", glow: "rgba(52,199,89,0.3)" },
  { id: "purple", label: "Purple", hex: "#c084fc", glow: "rgba(175,82,222,0.3)" },
  { id: "sky_blue", label: "Sky Blue", hex: "#7dd3fc", glow: "rgba(50,173,230,0.3)" },
  { id: "white", label: "White", hex: "#f5f5f7", glow: "rgba(200,200,200,0.3)" },
];

const STORAGE_PRICES = {
  "256GB": 82900,
  "512GB": 99900,
};

function OrderPageContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  
  const initialColorParam = searchParams.get("color");
  const initialColor = COLORS.some((c) => c.id === initialColorParam) 
    ? (initialColorParam as iPhoneColor) 
    : "black";

  const [selectedColor, setSelectedColor] = useState<iPhoneColor>(initialColor);
  const [selectedStorage, setSelectedStorage] = useState<StorageTier>("256GB");
  const [quantity, setQuantity] = useState(1);
  const [isSuccess, setIsSuccess] = useState(false);

  const currentColor = COLORS.find((c) => c.id === selectedColor)!;
  const totalPrice = STORAGE_PRICES[selectedStorage] * quantity;

  const handleCheckout = () => {
    setIsSuccess(true);
    setTimeout(() => {
      router.push("/");
    }, 2000);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="min-h-screen bg-[#f5f5f7] dark:bg-black text-black dark:text-white relative font-sans transition-colors duration-300 overflow-x-hidden"
    >
      <Navbar alwaysShow />

      <div className="max-w-7xl mx-auto px-6 lg:px-12 pt-[100px] pb-12">
        <div className="breadcrumb text-xs text-black/40 dark:text-white/40 mb-8">
          iPhone 17 &nbsp;/&nbsp; Order
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24">
          {/* L: Product Visual */}
          <div className="flex flex-col items-center justify-center relative min-h-[50vh] lg:min-h-[70vh]">
            <div className="relative w-full max-w-sm aspect-[1/2] lg:aspect-[3/4]">
              {COLORS.map((c) => {
                const isSelected = selectedColor === c.id;
                return (
                  <motion.div
                    key={c.id}
                    initial={false}
                    animate={{
                      opacity: isSelected ? 1 : 0,
                      scale: isSelected ? 1 : 0.95,
                      zIndex: isSelected ? 10 : 0,
                      pointerEvents: isSelected ? "auto" : "none",
                    }}
                    transition={{ type: "spring", stiffness: 300, damping: 30 }}
                    className="absolute inset-0 block"
                  >
                    <motion.div
                      animate={isSelected ? { y: [-12, 12, -12] } : { y: 0 }}
                      transition={{ repeat: Infinity, duration: 3, ease: "easeInOut" }}
                      className="w-full h-full relative"
                    >
                      <Image
                        src={`/different-colors/${c.id}_Iphone-17.png`}
                        alt={`iPhone 17 in ${c.label}`}
                        fill
                        className="object-contain"
                        priority={isSelected}
                        sizes="(max-width: 768px) 100vw, 50vw"
                        unoptimized
                      />
                    </motion.div>
                  </motion.div>
                );
              })}

              {/* Enhanced Soft Glow under phone */}
              <div 
                className="absolute -bottom-6 left-1/2 -translate-x-1/2 w-[60%] h-[40px] blur-3xl rounded-[100%] transition-colors duration-500 z-0"
                style={{ backgroundColor: currentColor.glow }}
              />
            </div>
            
            <div className="mt-8 text-2xl font-light tracking-wide">
              {currentColor.label}
            </div>
          </div>

          {/* R: Order Form */}
          <div className="flex flex-col pt-4 lg:pt-16">
            <button
              onClick={() => router.push("/#footer")}
              className="text-sm text-black/60 dark:text-white/60 hover:text-black dark:hover:text-white flex items-center gap-1 w-fit mb-6 transition-colors"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M19 12H5M12 19l-7-7 7-7"/>
              </svg>
              Back
            </button>

            <h1 className="text-4xl font-bold tracking-tight mb-1">
              Order iPhone 17
            </h1>
            <p className="text-sm text-black/50 dark:text-white/50 mb-10">
              Free delivery. Free returns.
            </p>

            {/* Color Selector */}
            <div className="mb-10">
              <label className="text-xs uppercase tracking-widest text-black/50 dark:text-white/50 mb-3 block font-semibold">
                Colour
              </label>
              <div className="flex flex-row gap-3">
                {COLORS.map((c) => {
                  const isSelected = selectedColor === c.id;
                  const isWhite = c.id === "white";
                  return (
                    <button
                      key={c.id}
                      onClick={() => setSelectedColor(c.id as iPhoneColor)}
                      className={`w-[36px] h-[36px] rounded-full transition-transform outline-none relative 
                        ${isSelected ? 'scale-110' : 'scale-100 hover:scale-105 border-2 border-transparent'}
                      `}
                      aria-label={c.label}
                    >
                      <div
                        className={`w-full h-full rounded-full ${isWhite ? 'border border-gray-300 dark:border-gray-600' : 'border-none'}`}
                        style={{ backgroundColor: c.hex }}
                      />
                      {isSelected && (
                        <div className={`absolute inset-0 rounded-full ring-2 ring-offset-2 ring-black dark:ring-white dark:ring-offset-black ring-offset-[#f5f5f7]`} />
                      )}
                    </button>
                  );
                })}
              </div>
              <div className="text-sm tracking-wide mt-3 text-black/80 dark:text-white/80">
                {currentColor.label}
              </div>
            </div>

            {/* Storage Selector */}
            <div className="mb-10">
              <label className="text-xs uppercase tracking-widest text-black/50 dark:text-white/50 mb-3 block font-semibold">
                Storage
              </label>
              <div className="flex flex-row gap-4">
                {(["256GB", "512GB"] as StorageTier[]).map((tier) => {
                  const isSelected = selectedStorage === tier;
                  return (
                    <div
                      key={tier}
                      onClick={() => setSelectedStorage(tier)}
                      className={`relative rounded-2xl border p-4 cursor-pointer w-[160px] transition-all hover:scale-[1.02]
                        ${isSelected
                          ? "bg-black/10 border-black/40 text-black dark:bg-white/10 dark:border-white/40 dark:text-white"
                          : "bg-black/5 border-black/10 text-black/70 hover:border-black/30 dark:bg-white/5 dark:border-white/10 dark:text-white/70 dark:hover:border-white/30"
                        }
                      `}
                    >
                      <div className="text-xl font-semibold mb-1">{tier}</div>
                      <div className="text-xs opacity-70">
                        from ₹{STORAGE_PRICES[tier].toLocaleString("en-IN")}
                      </div>
                      {isSelected && (
                        <div className="absolute top-4 right-4 text-blue-500">
                          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                            <polyline points="20 6 9 17 4 12" />
                          </svg>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Quantity Selector */}
            <div className="mb-12">
              <label className="text-xs uppercase tracking-widest text-black/50 dark:text-white/50 mb-3 block font-semibold">
                Quantity
              </label>
              <div className="rounded-full border border-black/20 dark:border-white/20 inline-flex items-center h-[42px]">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="w-10 h-[40px] flex items-center justify-center hover:bg-black/10 dark:hover:bg-white/10 rounded-l-full transition cursor-pointer"
                >
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="5" y1="12" x2="19" y2="12"></line></svg>
                </button>
                <div className="w-12 text-center text-lg font-medium">{quantity}</div>
                <button
                  onClick={() => setQuantity(Math.min(5, quantity + 1))}
                  className="w-10 h-[40px] flex items-center justify-center hover:bg-black/10 dark:hover:bg-white/10 rounded-r-full transition cursor-pointer"
                >
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg>
                </button>
              </div>
            </div>

            <div className="border-t border-black/10 dark:border-white/10 my-6"></div>

            {/* Total Row */}
            <div className="flex justify-between items-end mb-6">
              <div className="text-sm text-black/50 dark:text-white/50 font-medium">Total</div>
              <div className="text-3xl font-bold tracking-tight">
                ₹{totalPrice.toLocaleString("en-IN")}
              </div>
            </div>

            {/* CTA */}
            <style>{`
              .cta-button {
                background: linear-gradient(135deg, #007AFF, #5856D6);
                background-size: 200% auto;
                background-position: left center;
                transition: all 0.3s ease;
                box-shadow: 0 0 20px rgba(88, 86, 214, 0.3);
              }
              .cta-button:hover:not(:disabled) {
                background-position: right center;
                box-shadow: 0 0 30px rgba(88, 86, 214, 0.5);
                transform: translateY(-1px);
              }
              .cta-button:active:not(:disabled) {
                transform: scale(0.98);
              }
              .cta-success {
                background: linear-gradient(135deg, #34C759, #30D158) !important;
                box-shadow: 0 0 30px rgba(52, 199, 89, 0.4) !important;
                transform: scale(0.98) !important;
              }
            `}</style>
            <button
              onClick={handleCheckout}
              disabled={isSuccess}
              className={`w-full h-[56px] rounded-2xl text-white font-semibold text-lg outline-none overflow-hidden relative cta-button ${isSuccess ? 'cta-success cursor-default' : 'cursor-pointer'}`}
            >
              {isSuccess ? "✓ Added to Bag" : "Add to Bag"}
            </button>

            <div className="text-xs text-center text-black/30 dark:text-white/30 mt-4 tracking-wide font-medium flex gap-2 justify-center flex-wrap">
              <span className="flex items-center gap-1">🔒 Secure checkout</span>
              <span>&middot;</span>
              <span>Free delivery</span>
              <span>&middot;</span>
              <span>14-day returns</span>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export default function OrderPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-[#f5f5f7] dark:bg-black" />}>
      <OrderPageContent />
    </Suspense>
  );
}
