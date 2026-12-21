"use client";

import { motion } from "framer-motion";
import Magnetic from "@/components/ui/Magnetic";
import { SITE_CONFIG, CLIENTS } from "@/lib/constants";

export default function Hero() {
  return (
    <section id="hero" className="bg-white pt-0 px-0 sm:pt-3.5 sm:px-5 pb-3 sm:pb-4">
      {/* Full-screen edge-to-edge on mobile; rounded sky+clouds card on sm+ */}
      <div
        className="relative overflow-hidden rounded-none sm:rounded-[34px] max-w-[1400px] mx-auto min-h-[100svh] sm:min-h-[620px] flex flex-col items-center justify-center pt-[88px] sm:pt-[110px] pb-12 sm:pb-16 px-5 sm:px-10"
        style={{
          backgroundImage: `linear-gradient(180deg, rgba(28, 114, 204, 0.35) 0%, rgba(28, 114, 204, 0.08) 55%, rgba(255,255,255,0.12) 100%), url('/hero-clouds.jpg')`,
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
          className="relative z-10 text-center max-w-[760px] mx-auto"
        >
          <h1
            className="text-white font-semibold mb-5"
            style={{
              fontFamily: "var(--font-heading)",
              fontSize: "clamp(38px, 5.4vw, 68px)",
              lineHeight: 1.06,
              letterSpacing: "-0.03em",
              textShadow: "0 2px 24px rgba(15, 65, 130, 0.2)",
            }}
          >
            Growth for brands that
            <br />
            refuse to blend in.
          </h1>

          <p className="text-white/95 text-base sm:text-lg max-w-[560px] mx-auto mb-8 leading-relaxed">
            We build high-converting websites and run marketing that generates leads,
            drives sales, and makes your brand impossible to ignore.
          </p>

          {/* Dual Pill CTAs */}
          <div className="flex flex-wrap items-center justify-center gap-3.5">
            <Magnetic>
              <a
                href="#case-studies"
                className="inline-flex items-center justify-center px-6 py-3 rounded-full text-xs sm:text-sm font-semibold uppercase tracking-wider text-white bg-[#1D5CA3]/55 hover:bg-[#1D5CA3]/75 border border-white/25 backdrop-blur-md transition-all"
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
                className="inline-flex items-center gap-2.5 pl-6 pr-2 py-2 rounded-full text-xs sm:text-sm font-semibold uppercase tracking-wider text-white transition-all shadow-lg hover:-translate-y-0.5"
                style={{
                  fontFamily: "var(--font-heading)",
                  background: "var(--brand-gradient)",
                }}
              >
                Get Started
                <span className="w-8 h-8 rounded-full bg-white text-[#0F172A] grid place-items-center text-sm font-bold">
                  ↗
                </span>
              </a>
            </Magnetic>
          </div>

          {/* Rating line */}
          <div className="mt-8 sm:mt-10">
            <div className="inline-flex flex-col items-center px-4 sm:px-5 py-1.5 sm:py-2 rounded-full bg-white/75 backdrop-blur-md border border-white/80 shadow-xs">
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
      <div className="max-w-[1200px] mx-auto pt-5 sm:pt-8 pb-1 sm:pb-2">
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
