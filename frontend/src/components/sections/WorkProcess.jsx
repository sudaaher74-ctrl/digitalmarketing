"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";
import SectionHeading from "@/components/ui/SectionHeading";
import { PROCESS_STEPS, SITE_CONFIG } from "@/lib/constants";

const CARD_THEMES = [
  { frame: "#10D95E", pin: "#2563EB", icon: "💬", tilt: -2.5 },
  { frame: "#06B6D4", pin: "#8B5CF6", icon: "🔍", tilt: 2.2 },
  { frame: "#2563EB", pin: "#10D95E", icon: "🧭", tilt: -1.8 },
  { frame: "#8B5CF6", pin: "#EC4899", icon: "🎨", tilt: 2.5 },
  { frame: "#EC4899", pin: "#06B6D4", icon: "🚀", tilt: -2.0 },
  { frame: "linear-gradient(135deg, #10D95E 0%, #06B6D4 40%, #2563EB 75%, #EC4899 100%)", pin: "#2563EB", icon: "📈", tilt: 1.8 },
];

export default function WorkProcess() {
  const sectionRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start 0.8", "end 0.5"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 24,
    restDelta: 0.001,
  });

  const pathLength = useTransform(smoothProgress, [0, 1], [0, 1]);
  const lineGlowOpacity = useTransform(smoothProgress, [0, 0.2, 1], [0.2, 0.9, 1]);

  return (
    <section
      ref={sectionRef}
      id="process"
      className="section relative overflow-hidden bg-white border-t border-b border-[var(--hair)]"
      style={{
        backgroundImage:
          "repeating-linear-gradient(to bottom, transparent 0px, transparent 39px, rgba(15, 23, 42, 0.04) 40px)",
      }}
    >
      <div className="container relative z-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <SectionHeading
            number="04"
            subtitle="How we work"
            title="Six steps to launch & beyond."
          />

          {/* Live Scroll Progress Pill */}
          <div className="hidden md:flex items-center gap-3 px-4 py-2 rounded-full bg-white border border-slate-200 shadow-xs mb-14 shrink-0">
            <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
              Workflow Progress
            </span>
            <div className="w-24 h-1.5 rounded-full bg-slate-100 overflow-hidden">
              <motion.div
                className="h-full rounded-full bg-[#2563EB]"
                style={{ scaleX: smoothProgress, transformOrigin: "left" }}
              />
            </div>
          </div>
        </div>

        {/* Pinned Note Board with Scroll-Drawn Dashed Connector */}
        <div className="relative">
          {/* Desktop Scroll-Drawn SVG Connector Path */}
          <svg
            className="hidden lg:block absolute inset-0 w-full h-full pointer-events-none z-0"
            viewBox="0 0 1200 620"
            fill="none"
            preserveAspectRatio="none"
          >
            <path
              d="M 200 150 C 350 110, 450 190, 600 150 C 750 110, 850 190, 1000 150 C 1100 190, 1100 340, 980 390 C 820 450, 720 410, 600 450 C 450 490, 350 410, 200 450"
              stroke="rgba(15, 23, 42, 0.1)"
              strokeWidth="2.5"
              strokeDasharray="8 8"
            />
            <motion.path
              d="M 200 150 C 350 110, 450 190, 600 150 C 750 110, 850 190, 1000 150 C 1100 190, 1100 340, 980 390 C 820 450, 720 410, 600 450 C 450 490, 350 410, 200 450"
              stroke="#2563EB"
              strokeWidth="3"
              strokeDasharray="8 8"
              strokeLinecap="round"
              style={{ pathLength, opacity: lineGlowOpacity }}
            />
          </svg>

          {/* Horizontal Swipe Carousel on Mobile, 3x2 Grid on Tablet/Desktop */}
          <div className="flex sm:grid sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-8 lg:gap-10 overflow-x-auto sm:overflow-visible pt-5 pb-4 px-1 sm:px-0 snap-x snap-mandatory relative z-10">
            {PROCESS_STEPS.map((step, i) => {
              const theme = CARD_THEMES[i % CARD_THEMES.length];

              return (
                <motion.div
                  key={step.step}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  whileHover={{
                    rotate: 0,
                    y: -8,
                    scale: 1.02,
                    transition: { type: "spring", stiffness: 300, damping: 20 },
                  }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    type: "spring",
                    stiffness: 160,
                    damping: 18,
                    delay: (i % 3) * 0.06,
                  }}
                  className="shrink-0 w-[265px] sm:w-auto snap-center relative p-2.5 sm:p-3.5 rounded-[22px] sm:rounded-[26px] shadow-[0_14px_30px_-12px_rgba(15,23,42,0.16)] cursor-default sm:[transform:rotate(var(--tilt))]"
                  style={{ background: theme.frame, "--tilt": `${theme.tilt}deg` }}
                >
                  {/* 3D Push-Pin */}
                  <motion.div
                    initial={{ scale: 0, y: -12 }}
                    whileInView={{ scale: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{
                      type: "spring",
                      stiffness: 380,
                      damping: 16,
                      delay: 0.2 + (i % 3) * 0.08,
                    }}
                    className="absolute -top-3.5 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center pointer-events-none"
                  >
                    <span
                      className="w-7 h-7 rounded-full shadow-[0_6px_12px_rgba(0,0,0,0.28)] border-2 border-white/40 block relative"
                      style={{ background: theme.pin }}
                    >
                      <span className="absolute top-1 left-1.5 w-2 h-2 rounded-full bg-white/45" />
                    </span>
                  </motion.div>

                  {/* Crisp White Inner Note Card */}
                  <div className="bg-white rounded-[15px] sm:rounded-[18px] p-5 sm:p-7 min-h-[170px] sm:min-h-[210px] flex flex-col justify-between shadow-inner">
                    <div className="flex items-center justify-between mb-5">
                      <span
                        className="text-2xl font-bold text-[#0F172A]/85"
                        style={{ fontFamily: "var(--font-heading)", letterSpacing: "-0.03em" }}
                      >
                        {String(step.step).padStart(2, "0")}
                      </span>
                      <span className="w-9 h-9 rounded-full bg-slate-100 grid place-items-center text-lg">
                        {theme.icon}
                      </span>
                    </div>

                    <div>
                      <h3
                        className="text-[#0F172A] text-xl font-bold mb-2"
                        style={{ fontFamily: "var(--font-heading)" }}
                      >
                        {step.title}
                      </h3>
                      <p className="text-slate-600 text-[14px] leading-relaxed">
                        {step.description}
                      </p>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Bottom CTA Strip */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="mt-14 flex flex-col sm:flex-row items-center justify-center gap-4 text-center"
        >
          <span className="text-sm font-medium text-slate-600">
            Got an idea? Let&apos;s break it down together.
          </span>
          <a
            href={SITE_CONFIG.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-lime !py-2.5 !px-5 !text-xs uppercase tracking-wider"
          >
            Start Step 01 →
          </a>
        </motion.div>
      </div>
    </section>
  );
}
