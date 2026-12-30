"use client";

import { motion } from "framer-motion";
import Link from "next/link";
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
          className="text-center max-w-[780px] mx-auto mb-8 sm:mb-14"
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
            <span className="inline-flex items-center justify-center w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-[#06B6D4] text-white align-middle mx-1 text-base">
              ⚡
            </span>{" "}
            faster <span className="text-slate-400 font-normal">and</span>{" "}
            <span className="inline-flex items-center justify-center w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-[#EC4899] text-white align-middle mx-1 text-base">
              ✦
            </span>{" "}
            <span className="text-slate-500">more profitable brands</span>
          </h2>
          <div className="mt-5">
            <Link
              href="/about"
              className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#2563EB] hover:underline"
              style={{ fontFamily: "var(--font-heading)" }}
            >
              Meet the Divo Team →
            </Link>
          </div>
        </motion.div>

        {/* 3-Column Bento Grid (compact on mobile) */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-3 sm:gap-5">
          {/* Left Sky-Blue Card */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5 }}
            className="col-span-2 md:col-span-1 relative rounded-2xl sm:rounded-3xl p-4 sm:p-6 md:min-h-[340px] flex flex-col justify-between overflow-hidden bg-[#2563EB]"
          >
            <div className="flex items-center justify-between">
              <span
                className="text-white font-bold text-base sm:text-lg tracking-tight"
                style={{ fontFamily: "var(--font-heading)" }}
              >
                DIVO
              </span>
              <span className="w-8 h-8 sm:w-9 sm:h-9 rounded-xl bg-white text-[#0F172A] grid place-items-center text-sm font-bold shadow-sm">
                ↗
              </span>
            </div>

            <div className="bg-white rounded-xl sm:rounded-2xl p-4 sm:p-6 shadow-lg mt-5 sm:mt-12">
              <div
                className="text-3xl sm:text-4xl font-bold text-[#0F172A] mb-1 sm:mb-2"
                style={{ fontFamily: "var(--font-heading)", letterSpacing: "-0.03em" }}
              >
                {STATS[1].value}{STATS[1].suffix}
              </div>
              <p className="text-slate-500 text-xs sm:text-sm leading-relaxed">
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
            className="col-span-1 rounded-2xl sm:rounded-3xl p-4 sm:p-7 md:min-h-[340px] flex flex-col justify-between bg-[#F6F7F9] border border-slate-200/70"
          >
            <div>
              <div className="text-slate-500 text-[11px] sm:text-xs font-medium mb-1 sm:mb-2">
                Reigel AI SEO Clicks
              </div>
              <div
                className="text-3xl sm:text-5xl font-bold text-[#0F172A]"
                style={{ fontFamily: "var(--font-heading)", letterSpacing: "-0.03em" }}
              >
                15K+
              </div>
            </div>

            <div className="mt-4">
              <div className="flex -space-x-2 mb-2.5 sm:mb-4">
                {[
                  { init: "RG", bg: "#10D95E" },
                  { init: "BP", bg: "#06B6D4" },
                  { init: "MF", bg: "#2563EB" },
                  { init: "DA", bg: "#EC4899" },
                ].map((av) => (
                  <span
                    key={av.init}
                    className="w-7 h-7 sm:w-9 sm:h-9 rounded-full grid place-items-center text-white text-[10px] sm:text-xs font-bold ring-2 ring-white"
                    style={{ background: av.bg, fontFamily: "var(--font-heading)" }}
                  >
                    {av.init}
                  </span>
                ))}
              </div>
              <p className="text-slate-600 text-[11px] sm:text-sm leading-relaxed">
                Built in-house by Divo to audit websites, Search Console, and AI visibility.
              </p>
            </div>
          </motion.div>

          {/* Right Stacked Cards */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: 0.16 }}
            className="col-span-1 flex flex-col gap-3 sm:gap-5 md:min-h-[340px]"
          >
            {/* Top Soft Blue Card */}
            <div className="flex-1 rounded-2xl sm:rounded-3xl p-4 sm:p-7 bg-[#EFF6FF] border border-blue-100 text-[#0F172A] flex flex-col justify-between">
              <div className="text-[11px] sm:text-xs font-medium text-[#2563EB]">
                Beupros B2B Catalog
              </div>
              <div className="mt-2">
                <div
                  className="text-3xl sm:text-4xl font-bold mb-1 sm:mb-2 text-[#2563EB]"
                  style={{ fontFamily: "var(--font-heading)", letterSpacing: "-0.03em" }}
                >
                  4,200+
                </div>
                <p className="text-slate-600 text-[11px] sm:text-sm leading-relaxed">
                  Salon trade SKUs engineered on a custom Next.js wholesale storefront.
                </p>
              </div>
            </div>

            {/* Bottom Solid Slate/Blue Card */}
            <div className="rounded-2xl sm:rounded-3xl px-4 sm:px-7 py-3.5 sm:py-6 bg-[#2563EB] text-white flex items-center justify-between">
              <span className="text-[11px] sm:text-xs text-white/80 font-medium">
                Support
              </span>
              <span
                className="text-xl sm:text-3xl font-bold text-white"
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
