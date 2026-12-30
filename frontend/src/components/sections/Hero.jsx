"use client";

import { motion } from "framer-motion";
import Magnetic from "@/components/ui/Magnetic";
import { SITE_CONFIG, CLIENTS } from "@/lib/constants";

export default function Hero() {
  return (
    <section id="hero" className="relative overflow-hidden bg-white pt-0 px-0 sm:pt-3.5 sm:px-5 pb-3 sm:pb-4">
      {/* Crisp White Hero with Subtle Logo-Spectrum Ambient Glows */}
      <div
        className="relative overflow-hidden rounded-none sm:rounded-[34px] max-w-[1400px] mx-auto min-h-[92svh] sm:min-h-[600px] flex flex-col items-center justify-center pt-[96px] sm:pt-[110px] pb-12 sm:pb-16 px-5 sm:px-10 bg-white sm:border sm:border-slate-200/80"
      >
        {/* Subtle Logo-Color Ambient Glows */}
        <div
          className="pointer-events-none absolute -top-24 -left-24 w-96 h-96 rounded-full opacity-[0.12] blur-[100px]"
          style={{ background: "linear-gradient(135deg, #10D95E, #06B6D4)" }}
        />
        <div
          className="pointer-events-none absolute -bottom-24 -right-24 w-96 h-96 rounded-full opacity-[0.12] blur-[100px]"
          style={{ background: "linear-gradient(135deg, #2563EB, #8B5CF6, #EC4899)" }}
        />

        {/* Centered Hero Copy */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55 }}
          className="relative z-10 text-center max-w-[780px] mx-auto"
        >
          <span
            className="inline-flex items-center gap-2 border border-slate-200 bg-white/90 rounded-full px-4 py-1.5 mb-6 uppercase text-slate-600 shadow-2xs"
            style={{ fontFamily: "var(--font-heading)", fontSize: 11, letterSpacing: "1.5px", fontWeight: 600 }}
          >
            <span className="w-2 h-2 rounded-full" style={{ background: "var(--brand-gradient)" }} />
            Growth for brands that refuse to blend in
          </span>

          <h1
            className="text-[#0F172A] font-bold mb-5"
            style={{
              fontFamily: "var(--font-heading)",
              fontSize: "clamp(34px, 4.8vw, 60px)",
              lineHeight: 1.07,
              letterSpacing: "-0.03em",
            }}
          >
            Websites, <span className="brand-gradient-text">SEO</span> and Google Ads for growing Indian businesses.
          </h1>

          <p className="text-slate-600 text-base sm:text-lg max-w-[590px] mx-auto mb-8 leading-relaxed">
            We design and build your website, then bring customers to it through search and ads. Business websites start at ₹15,000.
          </p>

          {/* Dual Pill CTAs */}
          <div className="flex flex-wrap items-center justify-center gap-3.5">
            <Magnetic>
              <a
                href="#case-studies"
                className="inline-flex items-center justify-center px-6 py-3 rounded-full text-xs sm:text-sm font-semibold uppercase tracking-wider text-[#0F172A] bg-white hover:bg-slate-50 border border-slate-200 shadow-2xs transition-all"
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
                className="inline-flex items-center gap-2.5 pl-6 pr-2 py-2 rounded-full text-xs sm:text-sm font-semibold uppercase tracking-wider text-white bg-[#2563EB] hover:bg-[#1D4ED8] transition-all shadow-lg hover:-translate-y-0.5"
                style={{ fontFamily: "var(--font-heading)" }}
              >
                Get Started
                <span className="w-8 h-8 rounded-full bg-white text-[#2563EB] grid place-items-center text-sm font-bold">
                  ↗
                </span>
              </a>
            </Magnetic>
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
