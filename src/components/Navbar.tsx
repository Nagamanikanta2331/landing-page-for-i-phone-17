"use client";

import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useRouter } from "next/navigation";

const SHOW_NAV_THRESHOLD = 4750; // Shows up almost exactly as the 3D model appears

export default function Navbar({ alwaysShow = false }: { alwaysShow?: boolean }) {
  const router = useRouter();
  const [showNav, setShowNav] = useState(alwaysShow);
  
  const navRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (alwaysShow) return;
    const handleScroll = () => {
      setShowNav(window.scrollY > SHOW_NAV_THRESHOLD);
    };
    
    window.addEventListener("scroll", handleScroll);
    handleScroll(); // Initial check
    
    return () => window.removeEventListener("scroll", handleScroll);
  }, [alwaysShow]);

  useEffect(() => {
    const nav = navRef.current;
    if (!nav) return;
    
    const setMousePos = (e: MouseEvent) => {
      const rect = nav.getBoundingClientRect();
      nav.style.setProperty("--mouse-x", `${e.clientX - rect.left}px`);
      nav.style.setProperty("--mouse-y", `${e.clientY - rect.top}px`);
    };
    
    nav.addEventListener("mousemove", setMousePos);
    return () => {
      nav.removeEventListener("mousemove", setMousePos);
    };
  }, [showNav]);

  return (
    <>
      <style>{`
        .navbar-glass {
          background: linear-gradient(135deg, rgba(255, 255, 255, 0.18) 0%, rgba(255, 255, 255, 0.06) 50%, rgba(255, 255, 255, 0.12) 100%);
          backdrop-filter: blur(40px) saturate(180%) brightness(110%);
          -webkit-backdrop-filter: blur(40px) saturate(180%) brightness(110%);
          border: 1px solid rgba(255, 255, 255, 0.35);
          border-bottom: 1px solid rgba(255, 255, 255, 0.15);
          border-radius: 9999px;
          box-shadow:
            0 8px 32px rgba(0, 0, 0, 0.12),
            0 2px 8px rgba(0, 0, 0, 0.08),
            inset 0 1px 0 rgba(255, 255, 255, 0.4),
            inset 0 -1px 0 rgba(255, 255, 255, 0.1);
          padding: 10px 10px 10px 24px;
          min-width: 280px;
          transition: all 0.3s ease;
          position: relative;
          overflow: hidden;
        }

        html.dark .navbar-glass {
          /* Implicit dark mode defaults */
        }
        
        html:not(.dark) .navbar-glass {
          background: linear-gradient(135deg, rgba(255, 255, 255, 0.55) 0%, rgba(255, 255, 255, 0.25) 50%, rgba(255, 255, 255, 0.45) 100%);
          border: 1px solid rgba(255, 255, 255, 0.7);
          box-shadow:
            0 8px 32px rgba(0, 0, 0, 0.08),
            inset 0 1px 0 rgba(255, 255, 255, 0.9);
        }

        .navbar-glass:hover {
          box-shadow: 
            0 8px 32px rgba(0, 0, 0, 0.12),
            0 2px 8px rgba(0, 0, 0, 0.08),
            inset 0 1px 0 rgba(255, 255, 255, 0.4),
            inset 0 -1px 0 rgba(255, 255, 255, 0.1),
            inset 0 0 0 1px rgba(255,255,255,0.5);
        }
        
        html:not(.dark) .navbar-glass:hover {
          box-shadow: 
            0 8px 32px rgba(0, 0, 0, 0.08),
            inset 0 1px 0 rgba(255, 255, 255, 0.9),
            inset 0 0 0 1px rgba(255,255,255,0.7);
        }

        .navbar-glow {
          position: absolute;
          inset: 0;
          pointer-events: none;
          opacity: 0;
          transition: opacity 0.3s ease;
          background: radial-gradient(circle at var(--mouse-x, 50%) var(--mouse-y, 50%), rgba(255,255,255,0.15) 0%, transparent 60%);
          border-radius: 9999px;
        }

        .navbar-glass:hover .navbar-glow {
          opacity: 1;
        }

        .text-shimmer {
          background: linear-gradient(
            to right,
            rgba(255, 255, 255, 0.9) 0%,
            rgba(255, 255, 255, 0.9) 40%,
            #ffffff 50%,
            rgba(255, 255, 255, 0.9) 60%,
            rgba(255, 255, 255, 0.9) 100%
          );
          background-size: 200% auto;
          color: transparent;
          -webkit-background-clip: text;
          background-clip: text;
          animation: text-shimmer-anim 3s linear infinite;
        }

        html:not(.dark) .text-shimmer {
          background: linear-gradient(
            to right,
            rgba(0, 0, 0, 0.8) 0%,
            rgba(0, 0, 0, 0.8) 40%,
            #000000 50%,
            rgba(0, 0, 0, 0.8) 60%,
            rgba(0, 0, 0, 0.8) 100%
          );
          background-size: 200% auto;
          color: transparent;
          -webkit-background-clip: text;
          background-clip: text;
          animation: text-shimmer-anim 3s linear infinite;
        }

        @keyframes text-shimmer-anim {
          to {
            background-position: 200% center;
          }
        }
        
        .order-button-wrapper {
          border-radius: 9999px;
          padding: 8px 20px;
          font-size: 13px;
          font-weight: 600;
          color: white;
          border: none;
          position: relative;
          overflow: hidden;
          cursor: pointer;
          transition: all 0.4s ease;
          letter-spacing: 0.02em;
          background: linear-gradient(135deg, #007AFF 0%, #5856D6 50%, #AF52DE 100%);
          background-size: 200% 200%;
        }
        
        .order-button-wrapper::before {
          content: '';
          position: absolute;
          top: -50%;
          left: -75%;
          width: 50%;
          height: 200%;
          background: linear-gradient(90deg, transparent, rgba(255,255,255,0.3), transparent);
          transform: skewX(-20deg);
          transition: left 0.6s ease;
          pointer-events: none;
        }
        
        .order-button-wrapper:hover {
          background-position: 100% 50%;
          box-shadow: 0 0 20px rgba(88, 86, 214, 0.6), 0 0 40px rgba(88, 86, 214, 0.2);
        }
        
        .order-button-wrapper:hover::before {
          left: 125%;
        }

        @keyframes subtle-pulse {
          0%, 100% { box-shadow: 0 0 8px rgba(88,86,214,0.3); }
          50% { box-shadow: 0 0 16px rgba(88,86,214,0.6); }
        }
        
        .navbar-glass:hover .order-button-pulse-wrapper {
          animation: subtle-pulse 2s ease-in-out infinite;
          border-radius: 9999px;
        }
      `}</style>
      <div className="fixed top-[20px] left-1/2 -translate-x-1/2 z-50 pointer-events-none w-fit">
        <AnimatePresence>
          {showNav && (
            <motion.nav
              ref={navRef as React.RefObject<HTMLElement>}
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.6 }}
              className="pointer-events-auto navbar-glass flex flex-row items-center justify-between gap-4 sm:gap-8"
            >
              <div className="navbar-glow"></div>
              
              <span className="font-semibold text-sm tracking-[0.2em] uppercase text-black/80 dark:text-white/90 text-shimmer z-10">
                iPhone 17
              </span>

              <div className="order-button-pulse-wrapper z-10">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.97 }}
                  onClick={() => router.push('/order')}
                  className="order-button-wrapper whitespace-nowrap"
                >
                  Order
                </motion.button>
              </div>
            </motion.nav>
          )}
        </AnimatePresence>
      </div>
    </>
  );
}
