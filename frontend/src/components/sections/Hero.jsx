"use client";

import { motion } from "framer-motion";
import Magnetic from "@/components/ui/Magnetic";
import { SITE_CONFIG, CLIENTS } from "@/lib/constants";

const ARC_CARDS = [
  {
    type: "metric",
    tag: "SEO & Growth",
    value: "3.4x",
    label: "Organic Traffic",
    bars: [35, 52, 48, 70, 95],
    tilt: "rotateY(22deg) translateY(22px) scale(0.9)",
  },
  {
    type: "list",
    tag: "Recent Results",
    value: "+67%",
    rows: [
      { name: "Leads", val: "+180%" },
      { name: "Convert", val: "4.8%" },
      { name: "ROAS", val: "5.2x" },
    ],
    tilt: "rotateY(14deg) translateY(10px) scale(0.94)",
  },
  {
    type: "chart",
    tag: "Intelligence in Every Campaign",
    value: "98.5%",
    sub: "Client Satisfaction",
    tilt: "rotateY(6deg) translateY(3px) scale(0.98)",
  },
  {
    type: "dark",
    title: "Strategy that Combines Design, Code, and Performance Marketing",
    badge: "Divo Studio",
    tilt: "rotateY(0deg) translateY(0px) scale(1.02)",
  },
  {
    type: "blue",
    icon: "+",
    title: "Custom Websites",
    sub: "Built to convert visitors",
    tilt: "rotateY(-6deg) translateY(3px) scale(0.98)",
  },
  {
    type: "stat",
    tag: "Campaign Reach",
    value: "10+",
    sub: "Custom Projects Shipped",
    chips: ["Web", "SEO", "Ads"],
    tilt: "rotateY(-14deg) translateY(10px) scale(0.94)",
  },
  {
    type: "lime",
    tag: "Support",
    value: "24/7",
    sub: "Dedicated Team",
    tilt: "rotateY(-22deg) translateY(22px) scale(0.9)",
  },
];

export default function Hero() {
  return (
    <section id="hero" className="bg-white pt-3 sm:pt-4 px-3 sm:px-6 pb-4">
      {/* Rounded Sky-Blue Hero Container */}
      <div
        className="relative overflow-hidden rounded-[28px] sm:rounded-[36px] max-w-[1380px] mx-auto pt-[112px] sm:pt-[132px] pb-14 sm:pb-16 px-5 sm:px-10"
        style={{
          background:
            "linear-gradient(180deg, #1E78CE 0%, #3E98E8 45%, #7FC4F7 78%, #D6ECFE 100%)",
          boxShadow: "0 24px 60px -20px rgba(30, 120, 206, 0.35)",
        }}
      >
        {/* Soft atmospheric cloud glow at bottom */}
        <div
          className="pointer-events-none absolute inset-x-0 bottom-0 h-56 opacity-80"
          style={{
            background:
              "radial-gradient(ellipse 65% 75% at 20% 100%, rgba(255,255,255,0.85) 0%, transparent 70%), radial-gradient(ellipse 70% 80% at 80% 100%, rgba(255,255,255,0.85) 0%, transparent 70%), radial-gradient(ellipse 60% 60% at 50% 105%, rgba(255,255,255,0.9) 0%, transparent 70%)",
          }}
        />

        {/* Centered Hero Copy */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="relative z-10 text-center max-w-[780px] mx-auto"
        >
          <h1
            className="text-white font-semibold mb-5"
            style={{
              fontFamily: "var(--font-heading)",
              fontSize: "clamp(38px, 5.6vw, 68px)",
              lineHeight: 1.05,
              letterSpacing: "-0.03em",
            }}
          >
            Growth for brands that refuse to blend in.
          </h1>

          <p className="text-white/90 text-base sm:text-lg max-w-[560px] mx-auto mb-8 leading-relaxed">
            We build high-converting websites and run marketing that generates leads,
            drives sales, and makes your brand impossible to ignore.
          </p>

          {/* Dual Pill CTAs */}
          <div className="flex flex-wrap items-center justify-center gap-3.5">
            <Magnetic>
              <a
                href="#case-studies"
                className="inline-flex items-center justify-center px-6 py-3.5 rounded-full text-xs sm:text-sm font-semibold uppercase tracking-wider text-white bg-white/15 hover:bg-white/25 border border-white/25 backdrop-blur-md transition-all"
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
                className="inline-flex items-center gap-3 pl-6 pr-2.5 py-2 rounded-full text-xs sm:text-sm font-semibold uppercase tracking-wider text-[#0F172A] bg-[#D8FF5E] hover:bg-[#E2FF82] transition-all shadow-lg"
                style={{ fontFamily: "var(--font-heading)" }}
              >
                Get Started
                <span className="w-8 h-8 rounded-full bg-[#0F172A] text-white grid place-items-center text-sm">
                  ↗
                </span>
              </a>
            </Magnetic>
          </div>
        </motion.div>

        {/* Curved 3D Showcase Arc */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.2 }}
          className="relative z-10 mt-12 sm:mt-14"
        >
          <div
            className="flex lg:grid lg:grid-cols-7 gap-3 sm:gap-3.5 overflow-x-auto lg:overflow-visible pb-4 lg:pb-0 snap-x snap-mandatory items-center"
            style={{ perspective: "1400px" }}
          >
            {ARC_CARDS.map((card, idx) => {
              const baseCard =
                "shrink-0 w-[190px] sm:w-[205px] lg:w-auto h-[175px] sm:h-[185px] rounded-2xl p-4 flex flex-col justify-between snap-center transition-transform duration-300 hover:-translate-y-2 shadow-xl";

              if (card.type === "dark") {
                return (
                  <div
                    key={idx}
                    className={`${baseCard} bg-[#111315] text-white border border-white/10`}
                    style={{ transform: card.tilt }}
                  >
                    <span className="inline-flex items-center gap-1.5 text-[10px] uppercase tracking-wider text-[#D8FF5E] font-semibold">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#D8FF5E]" />
                      {card.badge}
                    </span>
                    <div
                      className="text-[13px] sm:text-sm font-medium leading-snug text-white/95"
                      style={{ fontFamily: "var(--font-heading)" }}
                    >
                      {card.title}
                    </div>
                  </div>
                );
              }

              if (card.type === "blue") {
                return (
                  <div
                    key={idx}
                    className={`${baseCard} text-white border border-white/25`}
                    style={{
                      background: "linear-gradient(155deg, #3B95EC 0%, #216FC4 100%)",
                      transform: card.tilt,
                    }}
                  >
                    <div className="w-8 h-8 rounded-full bg-white/20 grid place-items-center text-white text-lg font-bold mx-auto mt-2">
                      {card.icon}
                    </div>
                    <div className="text-center">
                      <div className="font-semibold text-sm" style={{ fontFamily: "var(--font-heading)" }}>
                        {card.title}
                      </div>
                      <div className="text-[11px] text-white/80 mt-0.5">{card.sub}</div>
                    </div>
                  </div>
                );
              }

              if (card.type === "lime") {
                return (
                  <div
                    key={idx}
                    className={`${baseCard} bg-[#D8FF5E] text-[#0F172A] border border-black/5`}
                    style={{ transform: card.tilt }}
                  >
                    <span className="text-[10px] uppercase tracking-wider font-semibold text-[#0F172A]/70">
                      {card.tag}
                    </span>
                    <div>
                      <div className="text-3xl font-bold tracking-tight" style={{ fontFamily: "var(--font-heading)" }}>
                        {card.value}
                      </div>
                      <div className="text-[11px] text-[#0F172A]/80 mt-0.5">{card.sub}</div>
                    </div>
                  </div>
                );
              }

              return (
                <div
                  key={idx}
                  className={`${baseCard} bg-white/95 backdrop-blur-md text-[#0F172A] border border-white`}
                  style={{ transform: card.tilt }}
                >
                  <div className="text-[10px] font-semibold uppercase tracking-wider text-slate-500">
                    {card.tag}
                  </div>

                  {card.type === "metric" && (
                    <div>
                      <div className="text-2xl font-bold text-[#0F172A] mb-2" style={{ fontFamily: "var(--font-heading)" }}>
                        {card.value}
                      </div>
                      <div className="flex items-end gap-1.5 h-12">
                        {card.bars.map((b, bi) => (
                          <div
                            key={bi}
                            className="flex-1 rounded-t-sm"
                            style={{
                              height: `${b}%`,
                              background: bi >= 3 ? "#2B85E4" : "#E2E8F0",
                            }}
                          />
                        ))}
                      </div>
                    </div>
                  )}

                  {card.type === "list" && (
                    <div className="space-y-1.5">
                      <div className="text-xl font-bold text-[#0F172A]" style={{ fontFamily: "var(--font-heading)" }}>
                        {card.value}
                      </div>
                      {card.rows.map((r) => (
                        <div key={r.name} className="flex justify-between text-[11px] text-slate-600 border-t border-slate-100 pt-1">
                          <span>{r.name}</span>
                          <span className="font-semibold text-[#2B85E4]">{r.val}</span>
                        </div>
                      ))}
                    </div>
                  )}

                  {card.type === "chart" && (
                    <div>
                      <div className="text-2xl font-bold text-[#0F172A]" style={{ fontFamily: "var(--font-heading)" }}>
                        {card.value}
                      </div>
                      <div className="text-[11px] text-slate-500 mb-2">{card.sub}</div>
                      <div className="h-9 w-full rounded-lg bg-gradient-to-t from-sky-100 to-sky-50 border border-sky-200/60 flex items-end overflow-hidden">
                        <div className="w-full h-5 bg-[#3E98E8]/35 rounded-tr-full" />
                      </div>
                    </div>
                  )}

                  {card.type === "stat" && (
                    <div>
                      <div className="text-3xl font-bold text-[#0F172A]" style={{ fontFamily: "var(--font-heading)" }}>
                        {card.value}
                      </div>
                      <div className="text-[11px] text-slate-500 mb-2">{card.sub}</div>
                      <div className="flex gap-1">
                        {card.chips.map((c) => (
                          <span key={c} className="px-2 py-0.5 text-[10px] rounded-full bg-slate-100 text-slate-700 font-medium">
                            {c}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Rating line */}
          <div className="text-center mt-8">
            <div className="text-xs sm:text-sm font-medium text-[#0F172A]/80">
              Rated 4.9/5 by our clients
            </div>
            <div className="text-[#F59E0B] tracking-[4px] text-sm mt-1">★★★★★</div>
          </div>
        </motion.div>
      </div>

      {/* Client Marquee Strip on Pure White */}
      <div className="max-w-[1200px] mx-auto pt-10 pb-4">
        <div className="marquee">
          <div className="mq-track">
            {[...CLIENTS, ...CLIENTS].map((client, i) => (
              <span
                key={`${client.name}-${i}`}
                className="flex items-center gap-2.5 text-slate-400 font-semibold text-base sm:text-lg tracking-tight uppercase"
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
