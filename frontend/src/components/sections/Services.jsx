"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import {
  HiOutlineCodeBracket,
  HiOutlineMagnifyingGlass,
  HiOutlineCursorArrowRays,
  HiOutlineSparkles,
  HiOutlineSwatch,
  HiOutlineDocumentText,
} from "react-icons/hi2";
import SectionHeading from "@/components/ui/SectionHeading";
import { SERVICES } from "@/lib/constants";

const ICONS = {
  code: HiOutlineCodeBracket,
  search: HiOutlineMagnifyingGlass,
  ads: HiOutlineCursorArrowRays,
  social: HiOutlineSparkles,
  design: HiOutlineSwatch,
  content: HiOutlineDocumentText,
};

const SERVICE_SLUGS = [
  "web-development",
  "seo-optimization",
  "google-ads",
  "social-media-marketing",
  "branding-design",
  "content-marketing",
];

const TAGS = [
  ["Next.js", "E-Commerce", "Landing Pages"],
  ["Technical SEO", "Local SEO"],
  ["ROI-Focused", "Lead Gen"],
  ["Instagram", "LinkedIn", "Growth"],
  ["Logo Design", "Identity"],
  ["Blogs", "Strategy"],
];

const CARD_THEMES = [
  {
    bg: "bg-white border border-slate-200/80",
    title: "text-[#0F172A]",
    desc: "text-slate-600",
    iconWrap: "bg-cyan-50 text-[#06B6D4]",
    tag: "bg-slate-100 text-slate-600",
    arrow: "text-[#06B6D4]",
  },
  {
    bg: "bg-[#F8FAFC] border border-slate-200/80",
    title: "text-[#0F172A]",
    desc: "text-slate-600",
    iconWrap: "bg-emerald-50 text-[#10D95E]",
    tag: "bg-white text-slate-600 border border-slate-200/70",
    arrow: "text-[#10D95E]",
  },
  {
    bg: "bg-gradient-to-br from-[#10D95E] to-[#06B6D4] border border-white/20",
    title: "text-white",
    desc: "text-white/90",
    iconWrap: "bg-white/20 text-white backdrop-blur-sm",
    tag: "bg-white/20 text-white",
    arrow: "text-white",
  },
  {
    bg: "bg-gradient-to-br from-[#2563EB] via-[#8B5CF6] to-[#EC4899] border border-white/20",
    title: "text-white",
    desc: "text-white/90",
    iconWrap: "bg-white/20 text-white backdrop-blur-sm",
    tag: "bg-white/20 text-white",
    arrow: "text-white",
  },
  {
    bg: "bg-gradient-to-br from-[#06B6D4] to-[#2563EB] border border-white/20",
    title: "text-white",
    desc: "text-white/90",
    iconWrap: "bg-white/20 text-white backdrop-blur-sm",
    tag: "bg-white/20 text-white",
    arrow: "text-white",
  },
  {
    bg: "bg-white border border-slate-200/80",
    title: "text-[#0F172A]",
    desc: "text-slate-600",
    iconWrap: "bg-pink-50 text-[#EC4899]",
    tag: "bg-slate-100 text-slate-600",
    arrow: "text-[#EC4899]",
  },
];

export default function Services() {
  return (
    <section id="services" className="section bg-white">
      <div className="container">
        <SectionHeading
          number="01"
          subtitle="What we do"
          title="Services built to move the needle"
          lede="A full-stack marketing team — from the site your customers land on to the campaigns that get them there."
        />

        <div className="grid grid-cols-1 md:grid-cols-4 gap-3.5 md:gap-5 auto-rows-auto md:auto-rows-[minmax(270px,auto)]">
          {SERVICES.map((service, i) => {
            const isLarge = i === 0 || i === 3;
            const spanClass = isLarge ? "md:col-span-2" : "md:col-span-1";
            const Icon = ICONS[service.icon] || HiOutlineSparkles;
            const theme = CARD_THEMES[i % CARD_THEMES.length];

            return (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.5, delay: i * 0.06 }}
                className={`${spanClass}`}
              >
                <Link
                  href={`/services/${SERVICE_SLUGS[i]}`}
                  className={`h-full group flex flex-col justify-between p-5 sm:p-8 rounded-2xl sm:rounded-3xl shadow-xs hover:shadow-xl hover:-translate-y-1 transition-all duration-300 ${theme.bg}`}
                >
                  <div className="flex justify-between items-start mb-6">
                    <span
                      className={`w-12 h-12 rounded-2xl grid place-items-center ${theme.iconWrap}`}
                    >
                      <Icon size={24} />
                    </span>
                    <span
                      className={`opacity-0 group-hover:opacity-100 transition-all duration-300 translate-x-1 group-hover:translate-x-0 text-xl font-bold ${theme.arrow}`}
                    >
                      ↗
                    </span>
                  </div>

                  <div>
                    <h3
                      className={`mb-2.5 font-bold ${theme.title}`}
                      style={{
                        fontFamily: "var(--font-heading)",
                        fontSize: isLarge ? 26 : 21,
                      }}
                    >
                      {service.title}
                    </h3>
                    <p className={`text-[14.5px] leading-relaxed mb-5 max-w-md ${theme.desc}`}>
                      {service.description}
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                      {TAGS[i]?.map((tag) => (
                        <span
                          key={tag}
                          className={`px-2.5 py-1 rounded-full text-[11px] font-medium ${theme.tag}`}
                          style={{ fontFamily: "var(--font-heading)" }}
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </Link>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
