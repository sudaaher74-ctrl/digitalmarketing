"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const LOGO_COLORS = ["#10D95E", "#06B6D4", "#2563EB", "#8B5CF6", "#EC4899"];

// Top-edge Y offsets matching the 7-card curved arc in Hero.jsx
const CARD_TOP_Y = [-22, -10, -2, 4, 2, -8, -20];

export default function HummingbirdFlight({ activeIndex, onSelectCard }) {
  const [isFlying, setIsFlying] = useState(false);
  const [direction, setDirection] = useState(1); // 1 = right, -1 = left
  const [prevIndex, setPrevIndex] = useState(0);
  const [trail, setTrail] = useState([]);

  // Auto-hop continuously across the 7 cards
  useEffect(() => {
    const interval = setInterval(() => {
      onSelectCard((current) => {
        const next = (current + 1) % 7;
        return next;
      });
    }, 2800);
    return () => clearInterval(interval);
  }, [onSelectCard]);

  // Trigger flight state + logo-color sparkle trail whenever activeIndex changes
  useEffect(() => {
    if (activeIndex === prevIndex) return;
    setDirection(activeIndex > prevIndex ? 1 : -1);
    setIsFlying(true);

    const startX = ((prevIndex + 0.5) / 7) * 100;
    const endX = ((activeIndex + 0.5) / 7) * 100;
    const startY = CARD_TOP_Y[prevIndex];
    const endY = CARD_TOP_Y[activeIndex];

    // Spawn 8 colorful particles along the parabolic flight arc
    const now = Date.now();
    const newParticles = Array.from({ length: 8 }).map((_, idx) => {
      const t = (idx + 1) / 9;
      const x = startX + (endX - startX) * t;
      const arcLift = Math.sin(t * Math.PI) * 38;
      const y = startY + (endY - startY) * t - arcLift;
      return {
        id: `${now}-${idx}`,
        x,
        y,
        color: LOGO_COLORS[idx % LOGO_COLORS.length],
        size: 5 + (idx % 3) * 2.5,
        delay: idx * 0.045,
      };
    });

    setTrail((old) => [...old.slice(-12), ...newParticles]);
    setPrevIndex(activeIndex);

    const landTimer = setTimeout(() => setIsFlying(false), 780);
    const cleanTimer = setTimeout(() => {
      setTrail((old) => old.filter((p) => !p.id.startsWith(`${now}-`)));
    }, 1500);

    return () => {
      clearTimeout(landTimer);
      clearTimeout(cleanTimer);
    };
  }, [activeIndex, prevIndex]);

  const targetLeft = `${((activeIndex + 0.5) / 7) * 100}%`;
  const targetTop = CARD_TOP_Y[activeIndex] - 26;

  return (
    <div className="hidden lg:block pointer-events-none absolute inset-x-0 top-0 h-32 z-30">
      {/* Rainbow Logo-Color Flight Trail */}
      <AnimatePresence>
        {trail.map((p) => (
          <motion.span
            key={p.id}
            initial={{ opacity: 0.95, scale: 0.4 }}
            animate={{
              opacity: 0,
              scale: 1.5,
              y: p.y + 14,
            }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.95, delay: p.delay, ease: "easeOut" }}
            className="absolute rounded-full"
            style={{
              left: `${p.x}%`,
              top: p.y,
              width: p.size,
              height: p.size,
              background: p.color,
              boxShadow: `0 0 12px ${p.color}`,
              transform: "translate(-50%, -50%)",
            }}
          />
        ))}
      </AnimatePresence>

      {/* The Animated Divo Hummingbird */}
      <motion.div
        animate={{
          left: targetLeft,
          top: isFlying ? [null, targetTop - 36, targetTop] : targetTop,
          scaleX: direction,
          rotate: isFlying ? [0, 12, -4] : [0, -3, 0],
        }}
        transition={{
          left: { type: "spring", stiffness: 95, damping: 16 },
          top: isFlying
            ? { duration: 0.78, times: [0, 0.45, 1], ease: "easeInOut" }
            : { duration: 0.3 },
          rotate: isFlying
            ? { duration: 0.75, ease: "easeInOut" }
            : { duration: 2.2, repeat: Infinity, ease: "easeInOut" },
        }}
        className="absolute -translate-x-1/2 -translate-y-1/2"
        style={{
          filter: "drop-shadow(0 6px 14px rgba(15, 23, 42, 0.22))",
        }}
      >
        <svg
          width="54"
          height="46"
          viewBox="0 0 120 100"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <linearGradient id="divoBirdGrad" x1="15" y1="85" x2="105" y2="20" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#2563EB" />
              <stop offset="28%" stopColor="#8B5CF6" />
              <stop offset="52%" stopColor="#EC4899" />
              <stop offset="75%" stopColor="#06B6D4" />
              <stop offset="100%" stopColor="#10D95E" />
            </linearGradient>
            <linearGradient id="divoWingGrad" x1="20" y1="60" x2="65" y2="12" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#EC4899" />
              <stop offset="50%" stopColor="#06B6D4" />
              <stop offset="100%" stopColor="#10D95E" />
            </linearGradient>
          </defs>

          {/* White soft backing halo so bird pops clearly on blue sky */}
          <path
            d="M36 86 C46 84, 54 74, 56 60 C58 46, 52 38, 40 38 C28 38, 22 46, 26 52 C32 58, 46 56, 54 48 C62 40, 72 30, 82 32 C88 33, 94 34, 108 32 C95 38, 86 41, 82 48 C78 58, 68 68, 54 70 C42 72, 34 78, 36 86 Z"
            fill="rgba(255,255,255,0.92)"
          />

          {/* Main continuous hummingbird body & tail */}
          <path
            d="M36 86 C46 84, 54 74, 56 60 C58 46, 52 38, 40 38 C28 38, 22 46, 26 52 C32 58, 46 56, 54 48 C62 40, 72 30, 82 32 C88 33, 94 34, 108 32 C95 38, 86 41, 82 48 C78 58, 68 68, 54 70 C42 72, 34 78, 36 86 Z"
            stroke="url(#divoBirdGrad)"
            strokeWidth="5.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            fill="none"
          />

          {/* Animated Upper Wing */}
          <motion.path
            d="M54 46 C46 28, 34 16, 24 14 C28 28, 36 40, 48 48"
            stroke="url(#divoWingGrad)"
            strokeWidth="5.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            fill="rgba(255,255,255,0.85)"
            style={{ originX: "52px", originY: "46px" }}
            animate={
              isFlying
                ? { rotate: [-28, 24, -28], scaleY: [0.85, 1.08, 0.85] }
                : { rotate: [0, -6, 0], scaleY: 1 }
            }
            transition={
              isFlying
                ? { duration: 0.16, repeat: Infinity, ease: "easeInOut" }
                : { duration: 2.2, repeat: Infinity, ease: "easeInOut" }
            }
          />
        </svg>
      </motion.div>
    </div>
  );
}
