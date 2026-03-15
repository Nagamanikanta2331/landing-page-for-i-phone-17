"use client";

import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const TOTAL_FRAMES = 120;
const SCROLL_PER_FRAME = 40;
const SCROLL_HEIGHT = TOTAL_FRAMES * SCROLL_PER_FRAME;

interface Description {
  title: string;
  subtitle: string;
}

function getActiveDescription(frameIndex: number): Description | null {
  if (frameIndex >= 0 && frameIndex <= 20) {
    return {
      title: "iPhone 17",
      subtitle: "Beautifully crafted. Impossibly thin.",
    };
  }

  if (frameIndex >= 35 && frameIndex <= 55) {
    return {
      title: "Dynamic Island",
      subtitle: "A display that does more. 6.1-inch Super Retina XDR.",
    };
  }

  if (frameIndex >= 70 && frameIndex <= 85) {
    return {
      title: "Thinnest iPhone Ever",
      subtitle: "An elegant design that fits perfectly in your hand.",
    };
  }

  if (frameIndex >= 95 && frameIndex <= 112) {
    return {
      title: "48MP Dual Fusion Camera",
      subtitle: "Pro-level photography. Effortless creativity.",
    };
  }

  return null;
}

export default function HeroSection() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const imagesRef = useRef<HTMLImageElement[]>([]);
  const [processedFrames, setProcessedFrames] = useState(0);
  const [frameIndex, setFrameIndex] = useState(0);
  const [windowHeight, setWindowHeight] = useState(0);
  const [isClient, setIsClient] = useState(false);
  const [heroReady, setHeroReady] = useState(false);

  useEffect(() => {
    setIsClient(true);
    setWindowHeight(window.innerHeight);

    const handleResize = () => setWindowHeight(window.innerHeight);
    window.addEventListener("resize", handleResize);

    return () => window.removeEventListener("resize", handleResize);
  }, []);

  useEffect(() => {
    const images: HTMLImageElement[] = [];
    const settledFrames = new Set<number>();

    const markFrameProcessed = (index: number, didLoad: boolean) => {
      if (settledFrames.has(index)) return;

      settledFrames.add(index);
      setProcessedFrames(settledFrames.size);

      if (didLoad && index === 0) {
        setHeroReady(true);
      }
    };

    for (let i = 1; i <= TOTAL_FRAMES; i++) {
      const img = new Image();
      const frameIndex = i - 1;
      const paddedIndex = i.toString().padStart(3, "0");
      img.onload = () => markFrameProcessed(frameIndex, true);
      img.onerror = () => markFrameProcessed(frameIndex, false);
      img.src = `/Header_Animation/ezgif-frame-${paddedIndex}.jpg`;

      if (img.complete && img.naturalWidth > 0) {
        markFrameProcessed(frameIndex, true);
      }

      images.push(img);
    }

    imagesRef.current = images;
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const getBestAvailableFrame = (index: number) => {
      const exactMatch = imagesRef.current[index];
      if (exactMatch?.complete && exactMatch.naturalWidth > 0) {
        return exactMatch;
      }

      for (let offset = 1; offset < TOTAL_FRAMES; offset += 1) {
        const previous = imagesRef.current[index - offset];
        if (previous?.complete && previous.naturalWidth > 0) {
          return previous;
        }

        const next = imagesRef.current[index + offset];
        if (next?.complete && next.naturalWidth > 0) {
          return next;
        }
      }

      return null;
    };

    const renderFrame = (index: number) => {
      const img = getBestAvailableFrame(index);
      if (!img) return;

      const dpr = window.devicePixelRatio || 1;
      const viewportWidth = window.innerWidth;
      const viewportHeight = window.innerHeight;
      const expectedWidth = Math.round(viewportWidth * dpr);
      const expectedHeight = Math.round(viewportHeight * dpr);

      // Only resize the canvas if the dimensions have actually changed
      // Changing canvas width/height clears it and is an expensive operation
      if (canvas.width !== expectedWidth || canvas.height !== expectedHeight) {
        canvas.width = expectedWidth;
        canvas.height = expectedHeight;
        canvas.style.width = `${viewportWidth}px`;
        canvas.style.height = `${viewportHeight}px`;
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      }

      const hRatio = viewportWidth / img.width;
      const vRatio = viewportHeight / img.height;
      const ratio = Math.max(hRatio, vRatio);
      const drawWidth = img.width * ratio;
      const drawHeight = img.height * ratio;
      const offsetX = (viewportWidth - drawWidth) / 2;
      const offsetY = (viewportHeight - drawHeight) / 2;

      ctx.clearRect(0, 0, viewportWidth, viewportHeight);
      ctx.drawImage(img, offsetX, offsetY, drawWidth, drawHeight);
    };

    renderFrame(frameIndex);
  }, [frameIndex, processedFrames, windowHeight]);

  // Optimize scroll rendering by using requestAnimationFrame
  useEffect(() => {
    let ticking = false;

    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          if (!scrollContainerRef.current) {
            ticking = false;
            return;
          }

          const rect = scrollContainerRef.current.getBoundingClientRect();
          const topOffset = -rect.top;

          let newIndex = 0;
          if (topOffset > 0) {
            const calculatedIndex = Math.floor(topOffset / SCROLL_PER_FRAME);
            newIndex = Math.min(TOTAL_FRAMES - 1, Math.max(0, calculatedIndex));
          }
          
          setFrameIndex((prevIndex) => {
            if (prevIndex !== newIndex) {
              return newIndex;
            }
            return prevIndex;
          });
          
          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const activeDescription = getActiveDescription(frameIndex);
  const isLoaded = isClient && heroReady;

  if (!isLoaded) {
    return (
      <section className="relative flex min-h-screen w-full items-center justify-center overflow-hidden bg-black px-6 text-white">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(160,180,255,0.18),_transparent_45%),linear-gradient(180deg,_rgba(255,255,255,0.06),_transparent_32%)]" />
        <div className="relative z-10 flex flex-col items-center gap-4 text-center">
          <div className="h-12 w-12 animate-spin rounded-full border-4 border-white/20 border-t-white" />
          <p className="text-sm uppercase tracking-[0.3em] text-white/50">
            Loading Experience...
          </p>
        </div>
      </section>
    );
  }

  if (!windowHeight) {
    return <section className="min-h-screen w-full bg-black" />;
  }

  return (
    <div
      ref={scrollContainerRef}
      className="relative w-full"
      style={{ height: `${SCROLL_HEIGHT + windowHeight}px` }}
    >
      <div className="sticky top-0 h-screen w-full overflow-hidden bg-black">
        <canvas
          ref={canvasRef}
          className="absolute inset-0 h-full w-full object-cover transition-opacity duration-300"
          style={{
            width: "100vw",
            height: "100vh",
            opacity: frameIndex > 115 ? 0 : 1,
          }}
        />

        <div className="absolute inset-0 z-10 flex flex-col justify-end px-4 pb-[10%] text-center text-white pointer-events-none">
          <AnimatePresence mode="wait">
            {activeDescription && (
              <motion.div
                key={activeDescription.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.5 }}
              >
                <h1 className="text-4xl font-bold tracking-tight md:text-6xl">
                  {activeDescription.title}
                </h1>
                <p className="mt-2 text-lg text-white/70 md:text-xl">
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
