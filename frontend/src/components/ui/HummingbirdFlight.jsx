"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const LOGO_COLORS = ["#10D95E", "#06B6D4", "#2563EB", "#8B5CF6", "#EC4899"];

// Top-edge Y offsets matching the 7-card curved arc in Hero.jsx (plus py-6 = 24px)
const CARD_TOP_Y = [-22, -10, -2, 4, 2, -8, -20];

export default function HummingbirdFlight({ activeIndex, onSelectCard }) {
  const [isFlying, setIsFlying] = useState(false);
  const [direction, setDirection] = useState(1); // 1 = right, -1 = left
  const [prevIndex, setPrevIndex] = useState(0);
  const [trail, setTrail] = useState([]);

  // Auto-hop continuously across the 7 cards
  useEffect(() => {
    const interval = setInterval(() => {
      onSelectCard((current) => (current + 1) % 7);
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
    const startY = 18 + CARD_TOP_Y[prevIndex];
    const endY = 18 + CARD_TOP_Y[activeIndex];

    const now = Date.now();
    const newParticles = Array.from({ length: 8 }).map((_, idx) => {
      const t = (idx + 1) / 9;
      const x = startX + (endX - startX) * t;
      const arcLift = Math.sin(t * Math.PI) * 34;
      const y = startY + (endY - startY) * t - arcLift;
      return {
        id: `${now}-${idx}`,
        x,
        y,
        color: LOGO_COLORS[idx % LOGO_COLORS.length],
        size: 5 + (idx % 3) * 2,
        delay: idx * 0.04,
      };
    });

    setTrail((old) => [...old.slice(-12), ...newParticles]);
    setPrevIndex(activeIndex);

    const landTimer = setTimeout(() => setIsFlying(false), 760);
    const cleanTimer = setTimeout(() => {
      setTrail((old) => old.filter((p) => !p.id.startsWith(`${now}-`)));
    }, 1450);

    return () => {
      clearTimeout(landTimer);
      clearTimeout(cleanTimer);
    };
  }, [activeIndex, prevIndex]);

  const targetLeft = `${((activeIndex + 0.5) / 7) * 100}%`;
  const targetTop = 24 + CARD_TOP_Y[activeIndex] - 20;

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
              scale: 1.45,
              y: p.y + 12,
            }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.9, delay: p.delay, ease: "easeOut" }}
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

      {/* Original Divo Hummingbird */}
      <motion.div
        animate={{
          left: targetLeft,
          top: isFlying ? [null, targetTop - 34, targetTop] : targetTop,
          scaleX: direction,
          rotate: isFlying ? [0, 10, -4] : [0, -3, 0],
          scaleY: isFlying ? [1, 0.92, 1.06, 1] : 1,
        }}
        transition={{
          left: { type: "spring", stiffness: 95, damping: 16 },
          top: isFlying
            ? { duration: 0.76, times: [0, 0.45, 1], ease: "easeInOut" }
            : { duration: 0.3 },
          rotate: isFlying
            ? { duration: 0.75, ease: "easeInOut" }
            : { duration: 2.2, repeat: Infinity, ease: "easeInOut" },
          scaleY: isFlying
            ? { duration: 0.18, repeat: 4, ease: "easeInOut" }
            : { duration: 0.2 },
        }}
        className="absolute -translate-x-1/2 -translate-y-1/2"
        style={{
          filter:
            "drop-shadow(0 0 6px rgba(255, 255, 255, 0.9)) drop-shadow(0 6px 12px rgba(15, 23, 42, 0.25))",
        }}
      >
        <img
          src="/divo-bird.png"
          alt="Divo hummingbird"
          width={52}
          height={47}
          className="w-[52px] h-auto select-none"
          draggable={false}
        />
      </motion.div>
    </div>
  );
}
