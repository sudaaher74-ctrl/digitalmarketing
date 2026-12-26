"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import SectionHeading from "@/components/ui/SectionHeading";
import { CASE_STUDIES } from "@/lib/constants";

export default function CaseStudies({ showFilters = false }) {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const categories = ["All", ...Array.from(new Set(CASE_STUDIES.map((s) => s.category)))];
  const filteredStudies =
    selectedCategory === "All"
      ? CASE_STUDIES
      : CASE_STUDIES.filter((s) => s.category === selectedCategory);

  return (
    <section id="case-studies" className="section bg-white">
      <div className="container">
        <SectionHeading
          number="03"
          subtitle="Case Studies"
          title="Real brands. Real results."
          lede="Explore how we design, build, and scale digital experiences for ambitious brands."
        />

        {showFilters && (
          <div className="flex flex-wrap gap-2 mb-10">
            {categories.map((cat) => {
              const active = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-4 py-2 rounded-full text-xs font-semibold uppercase tracking-wider transition-all cursor-pointer ${
                    active
                      ? "bg-[#2563EB] text-white shadow-sm"
                      : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                  }`}
                  style={{ fontFamily: "var(--font-heading)" }}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        )}

        <div className="flex flex-col gap-5 sm:gap-8">
          {filteredStudies.map((study, i) => {
            const isReversed = i % 2 === 1;
            const cleanDomain = (study.link || "").replace(/^https?:\/\//, "");

            return (
              <motion.article
                key={study.slug}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.55, delay: 0.05 }}
                className="group rounded-2xl sm:rounded-3xl bg-white border border-slate-200/80 overflow-hidden shadow-xs hover:shadow-xl hover:border-slate-300/80 transition-all duration-300"
              >
                <div className="grid lg:grid-cols-12 items-stretch">
                  {/* Visual Website Homescreen Preview */}
                  <Link
                    href={`/projects/${study.slug}`}
                    className={`lg:col-span-7 bg-[#F5F7FA] p-3.5 sm:p-8 lg:p-10 flex items-center justify-center relative overflow-hidden ${
                      isReversed ? "lg:order-2" : "lg:order-1"
                    }`}
                  >
                    <div className={study.projectType === "app" ? "relative w-[min(74%,300px)] rounded-[36px] border-[8px] border-slate-900 overflow-hidden bg-black shadow-2xl group-hover:scale-[1.015] transition-transform duration-500" : "w-full rounded-2xl overflow-hidden bg-white border border-slate-200/90 shadow-[0_18px_40px_-15px_rgba(15,23,42,0.14)] group-hover:scale-[1.015] transition-transform duration-500"}>
                      {/* Minimal Browser Top Bar */}
                      {!study.projectType && <div className="flex items-center justify-between px-4 py-2.5 bg-slate-50 border-b border-slate-200/80">
                        <div className="flex items-center gap-1.5">
                          <span className="w-2.5 h-2.5 rounded-full bg-slate-300" />
                          <span className="w-2.5 h-2.5 rounded-full bg-slate-300" />
                          <span className="w-2.5 h-2.5 rounded-full bg-slate-300" />
                        </div>
                        <span className="text-[11px] text-slate-400 font-medium tracking-tight">
                          {study.projectType ? `${study.title} · Preview` : cleanDomain}
                        </span>
                        <span className="w-8" />
                      </div>}

                      {/* Homescreen Screenshot */}
                      <div className={study.projectType === "app" ? "relative aspect-[436/846] w-full bg-black" : "relative aspect-[16/10] w-full bg-slate-100"}>
                        <Image
                          src={`/projects/${study.slug}.png`}
                          alt={`${study.title} ${study.projectType === "app" ? "app screen" : study.projectType === "software" ? "software dashboard" : "website homescreen"}`}
                          fill
                          sizes="(max-width: 1024px) 100vw, 60vw"
                          className={study.projectType === "app" ? "object-cover object-top" : "object-cover object-top"}
                        />
                      </div>
                    </div>
                  </Link>

                  {/* Editorial Content & Metrics */}
                  <div
                    className={`lg:col-span-5 p-5 sm:p-10 flex flex-col justify-between ${
                      isReversed ? "lg:order-1" : "lg:order-2"
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between mb-6">
                        <span
                          className="text-4xl font-bold text-slate-200 group-hover:text-[#2563EB] transition-colors"
                          style={{ fontFamily: "var(--font-heading)", letterSpacing: "-0.04em" }}
                        >
                          {String(i + 1).padStart(2, "0")}
                        </span>
                        <span
                          className="uppercase px-3 py-1 rounded-full bg-blue-50 text-[#2563EB] text-[11px] font-semibold tracking-wider"
                          style={{ fontFamily: "var(--font-heading)" }}
                        >
                          {study.category}
                        </span>
                      </div>

                      <Link href={`/projects/${study.slug}`}>
                        <h3
                          className="text-3xl sm:text-4xl font-bold text-[#0F172A] mb-3 group-hover:text-[#2563EB] transition-colors"
                          style={{ fontFamily: "var(--font-heading)" }}
                        >
                          {study.title}
                        </h3>
                      </Link>

                      <p className="text-slate-600 text-[15px] leading-relaxed mb-6">
                        {study.solution}
                      </p>

                      <div className="flex flex-wrap gap-2 mb-8">
                        {study.services.map((s) => (
                          <span
                            key={s}
                            className="px-3 py-1 rounded-full text-xs text-slate-600 bg-slate-100/80 border border-slate-200/70"
                            style={{ fontFamily: "var(--font-heading)" }}
                          >
                            {s}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div>
                      {/* Metrics */}
                      <div className="grid grid-cols-2 gap-6 py-5 border-t border-b border-slate-100 mb-6">
                        {study.metrics.map((m) => (
                          <div key={m.l}>
                            <div
                              className="text-3xl font-bold text-[#0F172A]"
                              style={{ fontFamily: "var(--font-heading)", letterSpacing: "-0.03em" }}
                            >
                              {m.v}
                            </div>
                            <div className="text-slate-500 text-xs mt-0.5">{m.l}</div>
                          </div>
                        ))}
                      </div>

                      {/* Actions */}
                      <div className="flex items-center justify-between gap-4">
                        <Link
                          href={`/projects/${study.slug}`}
                          className="inline-flex items-center gap-2 text-sm font-semibold text-[#0F172A] hover:text-[#2563EB] transition-colors"
                          style={{ fontFamily: "var(--font-heading)" }}
                        >
                          Read Case Study <span>→</span>
                        </Link>
                        {study.link && (
                          <a
                          href={study.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-semibold text-white bg-[#2563EB] hover:bg-[#1D4ED8] transition-colors"
                          style={{ fontFamily: "var(--font-heading)" }}
                        >
                          {study.projectType === "app" ? "Open App" : study.projectType === "software" ? "Open Software" : "Live Site"} <span>↗</span>
                        </a>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
