"use client";

import { motion } from "framer-motion";
import { STATS } from "@/lib/constants";

export default function WhyChooseUs() {
  return (
    <section id="why-us" className="section bg-white">
      <div className="container">
        {/* Centered Editorial Headline with Inline Icon Pills */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-[780px] mx-auto mb-14"
        >
          <div
            className="inline-flex items-center gap-2 uppercase text-[11px] font-semibold tracking-[1.6px] text-slate-500 mb-5"
            style={{ fontFamily: "var(--font-heading)" }}
          >
            <span className="w-1.5 h-1.5 rounded-full bg-[#0F172A]" />
            About Divo
          </div>

          <h2
            className="text-[#0F172A] font-semibold leading-[1.15]"
            style={{
              fontFamily: "var(--font-heading)",
              fontSize: "clamp(28px, 4.2vw, 48px)",
              letterSpacing: "-0.03em",
            }}
          >
            A digital growth partner dedicated to building{" "}
            <span className="inline-flex items-center justify-center w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-[#7EC2F7] text-[#0F172A] align-middle mx-1 text-base">
              ⚡
            </span>{" "}
            faster <span className="text-slate-400 font-normal">and</span>{" "}
            <span className="inline-flex items-center justify-center w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-[#D8FF5E] text-[#0F172A] align-middle mx-1 text-base">
              ✦
            </span>{" "}
            <span className="text-slate-500">more profitable brands</span>
          </h2>
        </motion.div>

        {/* 3-Column Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {/* Left Sky-Blue Card */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5 }}
            className="relative rounded-3xl p-6 min-h-[340px] flex flex-col justify-between overflow-hidden"
            style={{
              background: "linear-gradient(160deg, #1E78CE 0%, #4EA4EB 65%, #90CBFA 100%)",
            }}
          >
            <div className="flex items-center justify-between">
              <span
                className="text-white font-bold text-lg tracking-tight"
                style={{ fontFamily: "var(--font-heading)" }}
              >
                DIVO
              </span>
              <span className="w-9 h-9 rounded-xl bg-white text-[#0F172A] grid place-items-center text-sm font-bold shadow-sm">
                ↗
              </span>
            </div>

            <div className="bg-white rounded-2xl p-6 shadow-lg mt-12">
              <div
                className="text-4xl font-bold text-[#0F172A] mb-2"
                style={{ fontFamily: "var(--font-heading)", letterSpacing: "-0.03em" }}
              >
                {STATS[1].value}{STATS[1].suffix}
              </div>
              <p className="text-slate-500 text-sm leading-relaxed">
                Custom websites, SEO campaigns, and high-converting digital experiences delivered.
              </p>
            </div>
          </motion.div>

          {/* Center Soft Gray Card */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: 0.08 }}
            className="rounded-3xl p-7 min-h-[340px] flex flex-col justify-between bg-[#F6F7F9] border border-slate-200/70"
          >
            <div>
              <div className="text-slate-500 text-xs font-medium mb-2">
                Commitment to measurable
              </div>
              <div
                className="text-5xl font-bold text-[#0F172A]"
                style={{ fontFamily: "var(--font-heading)", letterSpacing: "-0.03em" }}
              >
                100%
              </div>
            </div>

            <div>
              <div className="flex -space-x-2.5 mb-4">
                {[
                  { init: "AE", bg: "#1E78CE" },
                  { init: "MF", bg: "#6C63FF" },
                  { init: "OS", bg: "#10B981" },
                  { init: "BK", bg: "#EC4899" },
                ].map((av) => (
                  <span
                    key={av.init}
                    className="w-9 h-9 rounded-full grid place-items-center text-white text-xs font-bold ring-2 ring-white"
                    style={{ background: av.bg, fontFamily: "var(--font-heading)" }}
                  >
                    {av.init}
                  </span>
                ))}
              </div>
              <p className="text-slate-600 text-sm leading-relaxed">
                &ldquo;Every strategy is backed by data, mobile-first code, and tailored to our exact business goals.&rdquo;
              </p>
            </div>
          </motion.div>

          {/* Right Stacked Lime + Dark Cards */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: 0.16 }}
            className="flex flex-col gap-5 min-h-[340px]"
          >
            {/* Top Neon Lime Card */}
            <div className="flex-1 rounded-3xl p-7 bg-[#D8FF5E] text-[#0F172A] flex flex-col justify-between">
              <div className="text-xs font-medium text-[#0F172A]/75">
                Average Revenue Lift
              </div>
              <div>
                <div
                  className="text-4xl font-bold mb-2"
                  style={{ fontFamily: "var(--font-heading)", letterSpacing: "-0.03em" }}
                >
                  +67%
                </div>
                <p className="text-[#0F172A]/80 text-xs sm:text-sm leading-relaxed">
                  Driven through conversion-focused web design, SEO, and targeted Google Ads.
                </p>
              </div>
            </div>

            {/* Bottom Dark Charcoal Card */}
            <div className="rounded-3xl px-7 py-6 bg-[#111315] text-white flex items-center justify-between">
              <span className="text-xs text-white/70 font-medium">
                Dedicated Support
              </span>
              <span
                className="text-3xl font-bold text-white"
                style={{ fontFamily: "var(--font-heading)", letterSpacing: "-0.03em" }}
              >
                24/7
              </span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
