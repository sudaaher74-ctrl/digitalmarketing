"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import Magnetic from "@/components/ui/Magnetic";
import HummingbirdFlight from "@/components/ui/HummingbirdFlight";
import { SITE_CONFIG, CLIENTS } from "@/lib/constants";

const ARC_CARDS = [
  {
    id: "seo",
    tilt: "perspective(850px) rotateY(34deg) translateY(-22px) scale(0.88)",
  },
  {
    id: "results",
    tilt: "perspective(850px) rotateY(22deg) translateY(-10px) scale(0.93)",
  },
  {
    id: "photo",
    tilt: "perspective(850px) rotateY(10deg) translateY(-2px) scale(0.98)",
  },
  {
    id: "chart",
    tilt: "perspective(850px) rotateY(0deg) translateY(4px) scale(1.02)",
  },
  {
    id: "dark",
    tilt: "perspective(850px) rotateY(-4deg) translateY(2px) scale(1)",
  },
  {
    id: "blue",
    tilt: "perspective(850px) rotateY(-18deg) translateY(-8px) scale(0.94)",
  },
  {
    id: "projects",
    tilt: "perspective(850px) rotateY(-32deg) translateY(-20px) scale(0.88)",
  },
];

export default function Hero() {
  const [activeCard, setActiveCard] = useState(0);

  const perchGlow = (idx) =>
    activeCard === idx
      ? "0 0 0 2px rgba(6, 182, 212, 0.75), 0 18px 40px -10px rgba(37, 99, 235, 0.35), 0 10px 24px -8px rgba(236, 72, 153, 0.25)"
      : undefined;
  return (
    <section id="hero" className="bg-white pt-2.5 sm:pt-3.5 px-2.5 sm:px-5 pb-4">
      {/* Rounded Sky + Clouds Hero Container */}
      <div
        className="relative overflow-hidden rounded-[26px] sm:rounded-[34px] max-w-[1400px] mx-auto pt-[92px] sm:pt-[108px] pb-10 sm:pb-12 px-4 sm:px-8"
        style={{
          backgroundImage: `linear-gradient(180deg, rgba(28, 114, 204, 0.35) 0%, rgba(28, 114, 204, 0.05) 55%, rgba(255,255,255,0.08) 100%), url('/hero-clouds.jpg')`,
          backgroundSize: "cover",
          backgroundPosition: "center bottom",
          boxShadow: "0 24px 60px -20px rgba(30, 120, 206, 0.35)",
        }}
      >
        {/* Centered Hero Copy */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55 }}
          className="relative z-10 text-center max-w-[740px] mx-auto"
        >
          <h1
            className="text-white font-medium mb-4"
            style={{
              fontFamily: "var(--font-heading)",
              fontSize: "clamp(34px, 4.7vw, 60px)",
              lineHeight: 1.06,
              letterSpacing: "-0.03em",
              textShadow: "0 2px 24px rgba(15, 65, 130, 0.2)",
            }}
          >
            Growth for brands that
            <br />
            refuse to blend in.
          </h1>

          <p className="text-white/90 text-sm sm:text-[15px] max-w-[520px] mx-auto mb-6 leading-relaxed">
            We build high-converting websites and run marketing that generates leads,
            drives sales, and makes your brand impossible to ignore.
          </p>

          {/* Dual Pill CTAs */}
          <div className="flex flex-wrap items-center justify-center gap-3">
            <Magnetic>
              <a
                href="#case-studies"
                className="inline-flex items-center justify-center px-5 py-2.5 rounded-full text-xs font-semibold uppercase tracking-wider text-white bg-[#1D5CA3]/55 hover:bg-[#1D5CA3]/75 border border-white/25 backdrop-blur-md transition-all"
                style={{ fontFamily: "var(--font-heading)" }}
              >
                View Our Work
              </a>
            </Magnetic>
            <Magnetic>
              <a
                href={SITE_CONFIG.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 pl-5 pr-1.5 py-1.5 rounded-full text-xs font-semibold uppercase tracking-wider text-[#0F172A] bg-[#D8FF5E] hover:bg-[#E2FF82] transition-all shadow-lg"
                style={{ fontFamily: "var(--font-heading)" }}
              >
                Get Started
                <span className="w-7 h-7 rounded-full bg-[#0F172A] text-white grid place-items-center text-xs">
                  ↗
                </span>
              </a>
            </Magnetic>
          </div>
        </motion.div>

        {/* Curved 3D Showcase Arc */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.15 }}
          className="relative z-10 mt-12 sm:mt-14 max-w-[1160px] mx-auto"
        >
          <HummingbirdFlight activeIndex={activeCard} onSelectCard={setActiveCard} />

          <div
            className="flex lg:grid lg:grid-cols-7 gap-2 lg:gap-1.5 overflow-x-auto lg:overflow-visible py-6 px-2 lg:px-0 snap-x snap-mandatory items-center"
          >
            {/* 1. SEO Bar Chart */}
            <div
              onMouseEnter={() => setActiveCard(0)}
              className="shrink-0 w-[160px] lg:w-auto h-[138px] rounded-2xl bg-white/95 backdrop-blur-md p-3.5 flex flex-col justify-between shadow-xl border border-white snap-center transition-all duration-300 hover:-translate-y-2"
              style={{ transform: ARC_CARDS[0].tilt, boxShadow: perchGlow(0) }}
            >
              <div className="text-[9px] font-semibold text-slate-500 leading-tight">
                SEO &amp; Organic
                <br />
                Traffic
              </div>
              <div className="flex items-end gap-1.5 h-14 pt-2">
                {[30, 45, 40, 62, 78, 100].map((h, i) => (
                  <div
                    key={i}
                    className="flex-1 rounded-t-xs"
                    style={{
                      height: `${h}%`,
                      background: i >= 4 ? "#2B85E4" : "#E2E8F0",
                    }}
                  />
                ))}
              </div>
            </div>

            {/* 2. Revenue Breakdown */}
            <div
              onMouseEnter={() => setActiveCard(1)}
              className="shrink-0 w-[165px] lg:w-auto h-[142px] rounded-2xl bg-white/95 backdrop-blur-md p-3.5 flex flex-col justify-between shadow-xl border border-white snap-center transition-all duration-300 hover:-translate-y-2"
              style={{ transform: ARC_CARDS[1].tilt, boxShadow: perchGlow(1) }}
            >
              <div>
                <div className="flex items-baseline justify-between">
                  <span className="text-base font-bold text-[#0F172A]" style={{ fontFamily: "var(--font-heading)" }}>
                    +67%
                  </span>
                  <span className="text-[9px] text-emerald-600 font-semibold">▲ ROI</span>
                </div>
                <div className="h-1.5 w-full bg-slate-100 rounded-full mt-1.5 overflow-hidden">
                  <div className="h-full w-3/4 bg-[#2B85E4] rounded-full" />
                </div>
              </div>
              <div className="space-y-1">
                {[
                  { l: "Leads", v: "+180%" },
                  { l: "Convert", v: "4.8%" },
                  { l: "ROAS", v: "5.2x" },
                ].map((r) => (
                  <div key={r.l} className="flex justify-between text-[9px] text-slate-600 border-t border-slate-100 pt-1">
                    <span>{r.l}</span>
                    <span className="font-semibold text-[#0F172A]">{r.v}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* 3. Visual Project Photo Card */}
            <div
              onMouseEnter={() => setActiveCard(2)}
              className="shrink-0 w-[165px] lg:w-auto h-[145px] rounded-2xl overflow-hidden relative shadow-xl border-2 border-white/90 snap-center transition-all duration-300 hover:-translate-y-2"
              style={{ transform: ARC_CARDS[2].tilt, boxShadow: perchGlow(2) }}
            >
              <Image
                src="/projects/aiva-enterprises.png"
                alt="Aiva Enterprises project"
                fill
                sizes="180px"
                className="object-cover object-right"
              />
              <div className="absolute inset-x-2 bottom-2 grid grid-cols-2 gap-1.5">
                <div className="bg-white/95 backdrop-blur-xs rounded-lg px-2 py-1 shadow-xs">
                  <div className="text-[8px] text-slate-500">Growth</div>
                  <div className="text-[10px] font-bold text-[#0F172A]">+180%</div>
                </div>
                <div className="bg-white/95 backdrop-blur-xs rounded-lg px-2 py-1 shadow-xs">
                  <div className="text-[8px] text-slate-500">Rating</div>
                  <div className="text-[10px] font-bold text-[#0F172A]">100%</div>
                </div>
              </div>
            </div>

            {/* 4. Area Chart Card */}
            <div
              onMouseEnter={() => setActiveCard(3)}
              className="shrink-0 w-[165px] lg:w-auto h-[146px] rounded-2xl bg-white/95 backdrop-blur-md p-3.5 flex flex-col justify-between shadow-xl border border-white snap-center transition-all duration-300 hover:-translate-y-2"
              style={{ transform: ARC_CARDS[3].tilt, boxShadow: perchGlow(3) }}
            >
              <div className="text-[10px] font-semibold text-[#0F172A] leading-tight">
                Intelligence in
                <br />
                Every Campaign
              </div>
              <svg viewBox="0 0 120 48" className="w-full h-14 overflow-visible">
                <defs>
                  <linearGradient id="skyArea" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#3E98E8" stopOpacity="0.45" />
                    <stop offset="100%" stopColor="#3E98E8" stopOpacity="0.02" />
                  </linearGradient>
                </defs>
                <path
                  d="M0,42 Q25,36 45,28 T85,18 T120,6 L120,48 L0,48 Z"
                  fill="url(#skyArea)"
                />
                <path
                  d="M0,42 Q25,36 45,28 T85,18 T120,6"
                  fill="none"
                  stroke="#2B85E4"
                  strokeWidth="2"
                />
              </svg>
            </div>

            {/* 5. Center Dark Studio Card */}
            <div
              onMouseEnter={() => setActiveCard(4)}
              className="shrink-0 w-[170px] lg:w-auto h-[146px] rounded-2xl bg-[#111315] text-white p-4 flex flex-col justify-center shadow-2xl border border-white/15 snap-center transition-all duration-300 hover:-translate-y-2"
              style={{ transform: ARC_CARDS[4].tilt, boxShadow: perchGlow(4) }}
            >
              <div
                className="text-[12px] sm:text-[13px] font-medium leading-snug text-white/95"
                style={{ fontFamily: "var(--font-heading)" }}
              >
                Strategy{" "}
                <span className="inline-flex w-3.5 h-3.5 rounded-full bg-[#D8FF5E] text-[#0F172A] items-center justify-center text-[8px] font-bold align-middle">
                  ●
                </span>{" "}
                that Combines{" "}
                <span className="text-white/60">Design, Code,</span> and Performance
                Marketing
              </div>
            </div>

            {/* 6. Translucent Blue + Card */}
            <div
              onMouseEnter={() => setActiveCard(5)}
              className="shrink-0 w-[160px] lg:w-auto h-[142px] rounded-2xl p-4 flex flex-col items-center justify-center text-center text-white shadow-xl border border-white/30 backdrop-blur-md snap-center transition-all duration-300 hover:-translate-y-2"
              style={{
                background:
                  "linear-gradient(155deg, rgba(66, 153, 235, 0.88) 0%, rgba(33, 111, 196, 0.92) 100%)",
                transform: ARC_CARDS[5].tilt,
                boxShadow: perchGlow(5),
              }}
            >
              <div className="w-8 h-8 rounded-full bg-white text-[#2B85E4] grid place-items-center text-lg font-bold mb-2 shadow-xs">
                +
              </div>
              <div className="text-xs font-semibold" style={{ fontFamily: "var(--font-heading)" }}>
                Custom Websites
              </div>
              <div className="text-[9px] text-white/80 mt-0.5">
                Launch &amp; scale faster
              </div>
            </div>

            {/* 7. Rightmost White Metric Card */}
            <div
              onMouseEnter={() => setActiveCard(6)}
              className="shrink-0 w-[160px] lg:w-auto h-[138px] rounded-2xl bg-white/95 backdrop-blur-md p-3.5 flex flex-col justify-between shadow-xl border border-white snap-center transition-all duration-300 hover:-translate-y-2"
              style={{ transform: ARC_CARDS[6].tilt, boxShadow: perchGlow(6) }}
            >
              <div className="flex flex-wrap gap-1">
                {["Web", "SEO", "Ads"].map((tag) => (
                  <span
                    key={tag}
                    className="px-2 py-0.5 rounded-full bg-slate-100 text-[9px] font-medium text-slate-600"
                  >
                    {tag}
                  </span>
                ))}
              </div>
              <div>
                <div className="text-[9px] text-slate-500">Projects Shipped</div>
                <div
                  className="text-2xl font-bold text-[#0F172A]"
                  style={{ fontFamily: "var(--font-heading)", letterSpacing: "-0.03em" }}
                >
                  10+
                </div>
              </div>
            </div>
          </div>

          {/* Mobile Bird Indicator + Card Dots */}
          <div className="flex lg:hidden items-center justify-center gap-2 mt-2">
            <motion.span
              animate={{ y: [0, -3, 0] }}
              transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
              className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-white/85 shadow-xs mr-1"
              aria-hidden="true"
            >
              <svg width="15" height="14" viewBox="0 0 120 100" fill="none">
                <path
                  d="M36 86 C46 84, 54 74, 56 60 C58 46, 52 38, 40 38 C28 38, 22 46, 26 52 C32 58, 46 56, 54 48 C62 40, 72 30, 82 32 C88 33, 94 34, 108 32 C95 38, 86 41, 82 48 C78 58, 68 68, 54 70 C42 72, 34 78, 36 86 Z"
                  stroke="#2B85E4"
                  strokeWidth="8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M54 46 C46 28, 34 16, 24 14 C28 28, 36 40, 48 48"
                  stroke="#EC4899"
                  strokeWidth="8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </motion.span>
            {ARC_CARDS.map((c, idx) => (
              <button
                key={c.id}
                type="button"
                aria-label={`Highlight card ${idx + 1}`}
                onClick={() => setActiveCard(idx)}
                className={`h-1.5 rounded-full transition-all duration-300 ${
                  activeCard === idx ? "w-5 bg-[#D8FF5E]" : "w-1.5 bg-white/60"
                }`}
              />
            ))}
          </div>

          {/* Rating line */}
          <div className="text-center mt-4">
            <div className="inline-flex flex-col items-center px-4 py-1.5 rounded-full bg-white/55 backdrop-blur-md border border-white/60 shadow-xs">
              <div className="text-xs font-semibold text-[#0F172A]">
                Rated 4.9/5 by our clients
              </div>
              <div className="text-[#F59E0B] tracking-[4px] text-xs mt-0.5">
                ★★★★★
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Client Marquee Strip on Pure White */}
      <div className="max-w-[1200px] mx-auto pt-8 pb-2">
        <div className="marquee">
          <div className="mq-track">
            {[...CLIENTS, ...CLIENTS].map((client, i) => (
              <span
                key={`${client.name}-${i}`}
                className="flex items-center gap-2.5 text-slate-400 font-semibold text-sm sm:text-base tracking-tight uppercase"
                style={{ fontFamily: "var(--font-heading)" }}
              >
                <span className="w-2 h-2 rounded-full bg-slate-300" />
                {client.name}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
