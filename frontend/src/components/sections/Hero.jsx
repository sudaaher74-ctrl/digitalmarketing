"use client";

import { motion } from "framer-motion";
import AnimatedCounter from "@/components/ui/AnimatedCounter";
import GalaxyBackground from "@/components/ui/GalaxyBackground";
import Magnetic from "@/components/ui/Magnetic";
import { STATS, SITE_CONFIG } from "@/lib/constants";

const bars = [
  { h: 34, color: "#E2E8F0" },
  { h: 48, color: "#E2E8F0" },
  { h: 42, color: "#E2E8F0" },
  { h: 64, color: "#E2E8F0" },
  { h: 56, color: "#E2E8F0" },
  { h: 88, color: "linear-gradient(180deg, #06B6D4 0%, #2563EB 100%)" },
  { h: 100, color: "linear-gradient(180deg, #10D95E 0%, #06B6D4 45%, #8B5CF6 80%, #EC4899 100%)" },
];

const progs = [
  { label: "Leads", w: 72, color: "#10D95E" },
  { label: "Convert", w: 90, color: "#06B6D4" },
  { label: "Traffic", w: 84, color: "#EC4899" },
];

export default function Hero() {
  return (
    <section id="hero" className="relative overflow-hidden">
      <GalaxyBackground />
      <div className="container pt-[110px] pb-[70px] relative z-10">
        <div className="grid lg:grid-cols-[1.05fr_0.95fr] gap-14 lg:gap-16 items-center">
          {/* Left */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span
              className="inline-flex items-center gap-2 border border-[var(--hair)] bg-white/80 backdrop-blur-sm rounded-full px-4 py-2 mb-5 uppercase text-[var(--muted)] shadow-xs"
              style={{ fontFamily: "var(--font-heading)", fontSize: 12, letterSpacing: "1.5px", fontWeight: 600 }}
            >
              <span className="w-2 h-2 rounded-full" style={{ background: "var(--brand-gradient)" }} />
              Digital Marketing Agency
            </span>

            <h1
              className="text-[var(--text)] mb-5 font-black"
              style={{
                fontFamily: "var(--font-heading)",
                fontSize: "clamp(44px, 6.4vw, 84px)",
              }}
            >
              Growth for brands that refuse to{" "}
              <span className="brand-gradient-text">blend in.</span>
            </h1>

            <p
              className="text-lg mb-7 text-[var(--muted)]"
              style={{ maxWidth: "850px" }}
            >
              We build high converting websites and run marketing that generates leads,
              drives sales, and makes your brand impossible to ignore.
            </p>

            <div className="flex flex-wrap gap-4">
              <Magnetic>
                <a href={SITE_CONFIG.whatsappUrl} target="_blank" rel="noopener noreferrer" className="btn-brand">Get in touch →</a>
              </Magnetic>
              <Magnetic>
                <a href="#case-studies" className="btn-brand-outline">View Our Work</a>
              </Magnetic>
            </div>

            <style jsx>{`
              .btn-brand {
                display: inline-flex;
                align-items: center;
                justify-content: center;
                gap: 8px;
                padding: 15px 28px;
                font-family: var(--font-heading);
                font-weight: 600;
                font-size: 15px;
                color: #fff;
                text-decoration: none;
                border-radius: 9999px;
                background: linear-gradient(135deg, #10D95E 0%, #06B6D4 30%, #2563EB 58%, #8B5CF6 80%, #EC4899 100%);
                box-shadow: 0 10px 28px -6px rgba(37, 99, 235, 0.38), 0 6px 16px -4px rgba(236, 72, 153, 0.25);
                transition: all 0.3s ease;
              }
              .btn-brand:hover {
                transform: translateY(-2px);
                box-shadow: 0 14px 34px -6px rgba(37, 99, 235, 0.5), 0 8px 20px -4px rgba(236, 72, 153, 0.35);
              }
              .btn-brand-outline {
                display: inline-flex;
                align-items: center;
                justify-content: center;
                gap: 8px;
                padding: 15px 28px;
                font-family: var(--font-heading);
                font-weight: 600;
                font-size: 15px;
                color: var(--text);
                text-decoration: none;
                border-radius: 9999px;
                background: rgba(255, 255, 255, 0.85);
                border: 1px solid var(--hair);
                backdrop-filter: blur(16px);
                -webkit-backdrop-filter: blur(16px);
                transition: all 0.3s ease;
              }
              .btn-brand-outline:hover {
                transform: translateY(-2px);
                background: #FFFFFF;
                border-color: rgba(15, 23, 42, 0.25);
                box-shadow: 0 8px 24px -6px rgba(15, 23, 42, 0.1);
              }
            `}</style>
          </motion.div>

          {/* Right: analytics card */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="relative"
          >
            <div
              className="p-7 rounded-2xl bg-white/95 backdrop-blur-md"
              style={{
                border: "1px solid var(--hair)",
                boxShadow: "0 20px 50px -12px rgba(15, 23, 42, 0.08), 0 4px 16px -4px rgba(37, 99, 235, 0.06)",
              }}
            >
              <div className="flex items-center gap-2.5">
                <span className="w-2 h-2 rounded-full" style={{ background: "#10D95E" }} />
                <span className="uppercase text-[var(--muted)]" style={{ fontFamily: "var(--font-heading)", letterSpacing: "1.5px", fontSize: 11 }}>
                  Live Campaign — last 30 days
                </span>
              </div>

              <div className="flex items-baseline gap-3 mt-5 mb-1">
                <span className="text-[var(--text)]" style={{ fontFamily: "var(--font-heading)", fontWeight: 700, fontSize: 52, letterSpacing: "-0.03em" }}>+67%</span>
                <span className="brand-gradient-text" style={{ fontFamily: "var(--font-heading)", fontWeight: 600, fontSize: 15 }}>▲ revenue growth</span>
              </div>
              <div className="text-[var(--muted-2)] text-[13px]">vs. previous period</div>

              {/* Bars */}
              <div className="flex items-end gap-2.5 h-[140px] my-6">
                {bars.map((bar, i) => (
                  <motion.div
                    key={i}
                    className="flex-1 rounded-t-md"
                    style={{ background: bar.color }}
                    initial={{ height: 0 }}
                    whileInView={{ height: `${bar.h}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.9, delay: 0.3 + i * 0.06, ease: [0.2, 0.8, 0.2, 1] }}
                  />
                ))}
              </div>

              {/* Mini progress */}
              <div className="grid grid-cols-3 gap-3.5 pt-5" style={{ borderTop: "1px solid var(--hair)" }}>
                {progs.map((p, i) => (
                  <div key={p.label}>
                    <div className="uppercase text-[var(--muted-2)] mb-2" style={{ fontFamily: "var(--font-heading)", fontSize: 10, letterSpacing: "1px" }}>{p.label}</div>
                    <div className="h-1.5 rounded-full overflow-hidden" style={{ background: "#E2E8F0" }}>
                      <motion.div
                        className="h-full rounded-full"
                        style={{ background: p.color }}
                        initial={{ width: 0 }}
                        whileInView={{ width: `${p.w}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 1.1, delay: 0.6 + i * 0.15 }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Floating chips */}
            <div
              className="absolute -top-6 -right-5 float-1 hidden sm:flex items-center gap-3 p-3 rounded-xl bg-white"
              style={{ border: "1px solid var(--hair)", boxShadow: "0 12px 30px -8px rgba(15, 23, 42, 0.1)" }}
            >
              <span className="w-[30px] h-[30px] rounded-lg grid place-items-center text-sm" style={{ background: "rgba(16, 217, 94, 0.12)", color: "#059669" }}>↗</span>
              <div>
                <div className="text-[var(--text)]" style={{ fontFamily: "var(--font-heading)", fontWeight: 700, fontSize: 16, lineHeight: 1 }}>+180%</div>
                <div className="text-[var(--muted)] text-[11px]">Engagement</div>
              </div>
            </div>
            <div
              className="absolute -bottom-6 -left-5 float-2 hidden sm:flex items-center gap-3 p-3 rounded-xl bg-white"
              style={{ border: "1px solid var(--hair)", boxShadow: "0 12px 30px -8px rgba(15, 23, 42, 0.1)" }}
            >
              <span className="w-[30px] h-[30px] rounded-lg grid place-items-center text-sm" style={{ background: "rgba(139, 92, 246, 0.12)", color: "var(--violet)" }}>◎</span>
              <div>
                <div className="text-[var(--text)]" style={{ fontFamily: "var(--font-heading)", fontWeight: 700, fontSize: 16, lineHeight: 1 }}>98.5%</div>
                <div className="text-[var(--muted)] text-[11px]">Satisfaction</div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Stat row */}
        <div
          className="mt-[70px] grid grid-cols-2 md:grid-cols-4 rounded-2xl overflow-hidden"
          style={{ background: "var(--hair)", gap: 1, border: "1px solid var(--hair)", boxShadow: "0 8px 30px -12px rgba(15, 23, 42, 0.06)" }}
        >
          {STATS.map((stat) => (
            <div key={stat.label} className="px-7 py-9 bg-white">
              <div className="brand-gradient-text" style={{ fontFamily: "var(--font-heading)", fontWeight: 700, fontSize: 44, letterSpacing: "-0.03em" }}>
                <AnimatedCounter value={stat.value} suffix={stat.suffix} />
              </div>
              <div className="text-[var(--muted)] text-sm mt-1.5">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
