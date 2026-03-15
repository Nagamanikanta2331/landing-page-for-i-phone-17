"use client";

import { useEffect, useRef, useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";

const TOTAL_FRAMES = 120;
const SCROLL_PER_FRAME = 40;
const SCROLL_HEIGHT = TOTAL_FRAMES * SCROLL_PER_FRAME;

interface Description {
  title: string;
  subtitle: string;
}

export default function HeroSection() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const imagesRef = useRef<HTMLImageElement[]>([]);
  const [imagesLoaded, setImagesLoaded] = useState(0);
  const [frameIndex, setFrameIndex] = useState(0);

  // Preload images
  useEffect(() => {
    const images: HTMLImageElement[] = [];
    let loadedCount = 0;

    for (let i = 1; i <= TOTAL_FRAMES; i++) {
      const img = new Image();
      const paddedIndex = i.toString().padStart(3, "0");
      img.src = `/Header_Animation/ezgif-frame-${paddedIndex}.jpg`;
      img.onload = () => {
        loadedCount++;
        setImagesLoaded(loadedCount);
      };
      images.push(img);
    }

    imagesRef.current = images;
  }, []);

  // Set up canvas and render frame
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    // Adjust canvas resolution for retina displays
    const setCanvasSize = () => {
      canvas.width = window.innerWidth * window.devicePixelRatio;
      canvas.height = window.innerHeight * window.devicePixelRatio;
      ctx.scale(window.devicePixelRatio, window.devicePixelRatio);
      renderFrame(frameIndex);
    };

    const renderFrame = (index: number) => {
      if (imagesRef.current.length === 0 || !imagesRef.current[index]) return;
      
      const img = imagesRef.current[index];
      if (!img.complete) return;

      // Object fit cover logic
      const hRatio = window.innerWidth / img.width;
      const vRatio = window.innerHeight / img.height;
      const ratio = Math.max(hRatio, vRatio);
      const centerShift_x = (window.innerWidth - img.width * ratio) / 2;
      const centerShift_y = (window.innerHeight - img.height * ratio) / 2;

      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.drawImage(
        img,
        0,
        0,
        img.width,
        img.height,
        centerShift_x,
        centerShift_y,
        img.width * ratio,
        img.height * ratio
      );
    };

    setCanvasSize();
    window.addEventListener("resize", setCanvasSize);

    return () => window.removeEventListener("resize", setCanvasSize);
  }, [imagesLoaded, frameIndex]);

  // Handle scroll logic
  useEffect(() => {
    const handleScroll = () => {
      if (!scrollContainerRef.current) return;
      
      // Get the bounding rect of the scroll container to calculate position relative to viewport
      const rect = scrollContainerRef.current.getBoundingClientRect();
      const topOffset = -rect.top;
      
      // Calculate active frame based on intersection with viewport
      // If we are at the top of the container or above it, frame is 0
      if (topOffset <= 0) {
        setFrameIndex(0);
        return;
      }

      const calculatedIndex = Math.floor(topOffset / SCROLL_PER_FRAME);
      setFrameIndex(Math.min(TOTAL_FRAMES - 1, Math.max(0, calculatedIndex)));
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    // Initial check
    handleScroll();

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Determine description text based on scroll position / frame
  const activeDescription = useMemo<Description | null>(() => {
    // Show initial title when phone is first revealing
    if (frameIndex >= 0 && frameIndex <= 20) {
      return {
        title: "iPhone 17",
        subtitle: "Beautifully crafted. Impossibly thin.",
      };
    }
    // Show "Dynamic Island" only when front display is prominent
    if (frameIndex >= 35 && frameIndex <= 55) {
      return {
        title: "Dynamic Island",
        subtitle: "A display that does more. 6.1-inch Super Retina XDR.",
      };
    }
    // Show "Thinnest" only when the side angle is visible
    if (frameIndex >= 70 && frameIndex <= 85) {
      return {
        title: "Thinnest iPhone Ever",
        subtitle: "An elegant design that fits perfectly in your hand.",
      };
    }
    // Show "Camera" only when the back is prominently featured
    if (frameIndex >= 95 && frameIndex <= 112) {
      return {
        title: "48MP Dual Fusion Camera",
        subtitle: "Pro-level photography. Effortless creativity.",
      };
    }
    
    // Return null in-between to fade the text out when spinning between angles
    return null;
  }, [frameIndex]);

  const isLoaded = imagesLoaded === TOTAL_FRAMES;

  if (!isLoaded) {
    return (
      <div className="w-full h-screen flex flex-col items-center justify-center bg-black text-white">
        <div className="w-12 h-12 border-4 border-white/20 border-t-white rounded-full animate-spin mb-4" />
        <p className="text-sm text-white/50 animate-pulse">Loading Experience...</p>
      </div>
    );
  }

  return (
    <div
      ref={scrollContainerRef}
      className="relative w-full"
      style={{ height: `${SCROLL_HEIGHT + window.innerHeight}px` }}
    >
      {/* Sticky container that stays fixed while wrapping container scrolls */}
      <div className="sticky top-0 w-full h-screen overflow-hidden bg-black">
        <canvas
          ref={canvasRef}
          className="absolute inset-0 w-full h-full object-cover transition-opacity duration-300"
          style={{ 
            width: "100vw", 
            height: "100vh",
            opacity: frameIndex > 115 ? 0 : 1 // Drop opacity at the very end for smooth transition
          }}
        />
        
        {/* Overlay Text */}
        <div className="absolute inset-0 pointer-events-none flex flex-col justify-end pb-[10%] px-4 z-10 text-center text-white">
          <AnimatePresence mode="wait">
            {activeDescription && (
              <motion.div
                key={activeDescription.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.5 }}
              >
                <h1 className="text-4xl md:text-6xl font-bold tracking-tight">
                  {activeDescription.title}
                </h1>
                <p className="text-lg md:text-xl text-white/70 mt-2">
                  {activeDescription.subtitle}
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
