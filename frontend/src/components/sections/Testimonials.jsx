"use client";

import { useRef, useState } from "react";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";
import { TESTIMONIALS } from "@/lib/constants";

const CARD_STYLES = [
  {
    bg: "#ECFDF5", // Soft Logo Emerald Tint
    avatarBg: "#10D95E",
    baseRotate: -6,
    positionClass: "lg:col-start-1 lg:col-end-7 lg:row-start-1 lg:mt-4 z-10",
    sparklePos: "-top-4 -right-4",
  },
  {
    bg: "#FDF2F8", // Soft Logo Pink Tint
    avatarBg: "#EC4899",
    baseRotate: 5,
    positionClass: "lg:col-start-7 lg:col-end-13 lg:row-start-1 lg:mt-8 z-20",
    sparklePos: "-bottom-4 -right-4",
  },
  {
    bg: "#EFF6FF", // Soft Logo Blue Tint
    avatarBg: "#2563EB",
    baseRotate: -2,
    positionClass: "lg:col-start-4 lg:col-end-10 lg:row-start-2 lg:-mt-12 z-30",
    sparklePos: "-bottom-4 -right-3",
  },
];

function Sparkle({ className = "", delay = 0 }) {
  return (
    <motion.svg
      width="32"
      height="32"
      viewBox="0 0 32 32"
      fill="none"
      className={`pointer-events-none select-none ${className}`}
      animate={{
        scale: [0.9, 1.18, 0.9],
        rotate: [0, 12, 0],
      }}
      transition={{
        duration: 3.4,
        repeat: Infinity,
        ease: "easeInOut",
        delay,
      }}
    >
      <path
        d="M16 1 C17.5 11.5, 20.5 14.5, 31 16 C20.5 17.5, 17.5 20.5, 16 31 C14.5 20.5, 11.5 17.5, 1 16 C11.5 14.5, 14.5 11.5, 16 1 Z"
        fill="#FFFFFF"
        stroke="#0F172A"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
    </motion.svg>
  );
}

export default function Testimonials() {
  const sectionRef = useRef(null);
  const [activeCard, setActiveCard] = useState(2);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start 0.85", "end 0.4"],
  });

  const smoothScroll = useSpring(scrollYProgress, {
    stiffness: 110,
    damping: 22,
  });

  const leftCardX = useTransform(smoothScroll, [0, 1], [40, 0]);
  const rightCardX = useTransform(smoothScroll, [0, 1], [-40, 0]);
  const bottomCardY = useTransform(smoothScroll, [0, 1], [35, 0]);

  return (
    <section
      ref={sectionRef}
      id="testimonials"
      className="section relative overflow-hidden bg-white"
    >
      {/* Subtle Background Swoosh & Dot Grids */}
      <svg
        className="pointer-events-none absolute inset-0 w-full h-full opacity-50"
        viewBox="0 0 1200 700"
        fill="none"
        preserveAspectRatio="none"
      >
        <path
          d="M -60 440 C 260 440, 320 120, 620 220 C 920 320, 960 560, 1260 360"
          stroke="rgba(15, 23, 42, 0.06)"
          strokeWidth="2.5"
        />
      </svg>

      <div className="container relative z-10 max-w-[1040px]">
        {/* Centered Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.55 }}
          className="text-center mb-14"
        >
          <span
            className="text-xs uppercase tracking-[1.6px] font-semibold text-[#2563EB] block mb-3"
            style={{ fontFamily: "var(--font-heading)" }}
          >
            05 — Client Testimonials
          </span>
          <h2
            className="text-[#0F172A] font-bold"
            style={{
              fontFamily: "var(--font-heading)",
              fontSize: "clamp(34px, 5vw, 54px)",
              letterSpacing: "-0.03em",
            }}
          >
            What clients say
          </h2>
          <p className="text-slate-500 text-sm mt-2">
            Click or hover any card to bring it forward
          </p>
        </motion.div>

        {/* Horizontal Swipe on Mobile, Staggered Cluster on Desktop */}
        <div className="flex md:grid md:grid-cols-2 lg:grid-cols-12 gap-5 lg:gap-4 overflow-x-auto md:overflow-visible pb-6 pt-3 px-2 md:px-0 snap-x snap-mandatory items-stretch md:items-start relative">
          {TESTIMONIALS.map((t, i) => {
            const style = CARD_STYLES[i % CARD_STYLES.length];
            const initials = t.name
              .split(" ")
              .map((n) => n[0])
              .join("")
              .slice(0, 2);
            const isActive = activeCard === i;
            const scrollMotion =
              i === 0
                ? { x: leftCardX }
                : i === 1
                ? { x: rightCardX }
                : { y: bottomCardY };

            return (
              <motion.div
                key={t.name}
                onClick={() => setActiveCard(i)}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                whileHover={{
                  rotate: 0,
                  y: -10,
                  scale: 1.03,
                  transition: { type: "spring", stiffness: 320, damping: 20 },
                }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  type: "spring",
                  stiffness: 150,
                  damping: 18,
                  delay: i * 0.08,
                }}
                className={`shrink-0 w-[82vw] max-w-[320px] md:w-auto md:max-w-none snap-center relative cursor-pointer rounded-2xl p-6 sm:p-8 flex flex-col justify-between transition-shadow duration-300 md:[transform:rotate(var(--tilt))] ${style.positionClass}`}
                style={{
                  ...scrollMotion,
                  "--tilt": `${style.baseRotate}deg`,
                  zIndex: isActive ? 40 : 10 + i,
                }}
              >
                {/* Card Body with Solid Neo-Brutalist Shadow */}
                <div
                  className="absolute inset-0 rounded-2xl border-[1.5px] border-[#0F172A] pointer-events-none"
                  style={{
                    background: style.bg,
                    boxShadow: isActive
                      ? "12px 12px 0px #0F172A"
                      : "8px 8px 0px #0F172A",
                  }}
                />

                {/* Animated Sparkle */}
                <Sparkle
                  className={`absolute z-20 ${style.sparklePos}`}
                  delay={i * 0.7}
                />

                {/* Content */}
                <div className="relative z-10 flex flex-col justify-between h-full">
                  <div>
                    <div className="mb-4 text-[#0F172A] tracking-[4px] text-sm font-bold">
                      ★★★★★
                    </div>
                    <p className="text-[#0F172A]/90 text-[15px] leading-relaxed mb-6 font-medium">
                      &ldquo;{t.quote}&rdquo;
                    </p>
                  </div>

                  <div className="flex items-center gap-3.5 pt-4 border-t border-[#0F172A]/20">
                    <span
                      className="w-11 h-11 rounded-full grid place-items-center text-white shrink-0 border border-[#0F172A]"
                      style={{
                        background: style.avatarBg,
                        fontFamily: "var(--font-heading)",
                        fontWeight: 700,
                        fontSize: 13,
                      }}
                    >
                      {initials}
                    </span>
                    <div>
                      <div
                        className="text-[#0F172A] font-bold text-sm"
                        style={{ fontFamily: "var(--font-heading)" }}
                      >
                        {t.name}
                      </div>
                      <div className="text-[#0F172A]/70 text-xs">
                        {t.role}, {t.company}
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
