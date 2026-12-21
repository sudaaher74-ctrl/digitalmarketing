"use client";

import { motion } from "framer-motion";
import { HiOutlinePhone, HiOutlineMapPin, HiArrowUpRight } from "react-icons/hi2";
import { SITE_CONFIG } from "@/lib/constants";

export default function Contact() {
  return (
    <section id="contact" className="py-8 sm:py-20 px-3 sm:px-6 bg-white">
      <div
        className="max-w-[1280px] mx-auto rounded-[24px] sm:rounded-[36px] p-5 sm:p-12 lg:p-16 relative overflow-hidden bg-[#111315] text-white"
        style={{
          boxShadow: "0 24px 60px -20px rgba(15, 23, 42, 0.35)",
        }}
      >
        {/* Subtle Sky-Blue & Lime Ambient Glows */}
        <div
          className="pointer-events-none absolute -top-24 -right-24 w-96 h-96 rounded-full opacity-25 blur-[100px]"
          style={{ background: "#2B85E4" }}
        />
        <div
          className="pointer-events-none absolute -bottom-24 -left-24 w-80 h-80 rounded-full opacity-15 blur-[100px]"
          style={{ background: "#D8FF5E" }}
        />

        <div className="grid lg:grid-cols-2 gap-6 sm:gap-10 lg:gap-16 items-center relative z-10">
          {/* Left */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <span
              className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[1.5px] font-semibold text-[#D8FF5E] mb-2.5 sm:mb-4"
              style={{ fontFamily: "var(--font-heading)" }}
            >
              <span className="w-1.5 h-1.5 rounded-full bg-[#D8FF5E]" />
              07 — Contact
            </span>
            <h2
              className="text-white mb-2.5 sm:mb-4"
              style={{
                fontFamily: "var(--font-heading)",
                fontSize: "clamp(26px, 4.4vw, 50px)",
              }}
            >
              Let&apos;s build something that converts.
            </h2>
            <p className="text-white/70 text-sm sm:text-base mb-5 sm:mb-8 max-w-[420px] leading-relaxed">
              Book a free consultation. Tell us where you want to grow and we&apos;ll show you how to get there.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-3 sm:gap-4">
              <div className="flex items-center gap-3 min-w-0">
                <span className="w-9 h-9 rounded-lg bg-white/10 border border-white/10 grid place-items-center shrink-0 text-[#D8FF5E]">
                  <HiOutlinePhone size={17} />
                </span>
                <div>
                  <div
                    className="uppercase text-white/50 text-[10px] tracking-[1.4px]"
                    style={{ fontFamily: "var(--font-heading)" }}
                  >
                    Phone
                  </div>
                  <a
                    className="text-white text-sm sm:text-base underline underline-offset-4 hover:text-[#D8FF5E] transition-colors"
                    href={`tel:+${SITE_CONFIG.whatsapp}`}
                  >
                    {SITE_CONFIG.phone}
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-3 min-w-0">
                <span className="w-9 h-9 rounded-lg bg-white/10 border border-white/10 grid place-items-center shrink-0 text-[#D8FF5E]">
                  <HiOutlineMapPin size={17} />
                </span>
                <div>
                  <div
                    className="uppercase text-white/50 text-[10px] tracking-[1.4px]"
                    style={{ fontFamily: "var(--font-heading)" }}
                  >
                    Location
                  </div>
                  <div className="text-white text-sm sm:text-base">{SITE_CONFIG.address}</div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right: Compact CTA Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <div className="p-5 sm:p-8 rounded-2xl sm:rounded-3xl bg-white text-[#0F172A] shadow-2xl">
              <h3 className="text-lg sm:text-2xl text-[#0F172A] mb-1.5 sm:mb-2" style={{ fontFamily: "var(--font-heading)" }}>
                Skip the forms. Let&apos;s talk directly.
              </h3>
              <p className="text-slate-600 text-xs sm:text-sm mb-4 sm:mb-6 leading-relaxed">
                No dashboards, no waiting. Message us on WhatsApp or call directly.
              </p>

              <div className="flex flex-col gap-2.5 sm:gap-3">
                <a
                  href={SITE_CONFIG.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between px-4 py-3 sm:px-5 sm:py-3.5 rounded-xl sm:rounded-2xl group transition-all duration-300 bg-[#D8FF5E] hover:bg-[#E2FF82]"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="w-9 h-9 shrink-0 rounded-full grid place-items-center bg-[#0F172A] text-[#D8FF5E]">
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51a12.8 12.8 0 0 0-.57-.01c-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z" />
                      </svg>
                    </div>
                    <div>
                      <div className="text-[#0F172A] font-bold text-sm" style={{ fontFamily: "var(--font-heading)" }}>
                        Chat on WhatsApp
                      </div>
                      <div className="text-[#0F172A]/75 text-xs">Quick reply on project ideas</div>
                    </div>
                  </div>
                  <div className="w-8 h-8 shrink-0 rounded-full bg-[#0F172A] text-white flex items-center justify-center group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform">
                    <HiArrowUpRight size={15} />
                  </div>
                </a>

                <a
                  href={`tel:+${SITE_CONFIG.whatsapp}`}
                  className="flex items-center justify-between px-4 py-3 sm:px-5 sm:py-3.5 rounded-xl sm:rounded-2xl group transition-all duration-300 bg-[#F6F7F9] hover:bg-slate-100 border border-slate-200/80"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="w-9 h-9 shrink-0 rounded-full grid place-items-center bg-sky-50 text-[#2B85E4]">
                      <HiOutlinePhone size={17} />
                    </div>
                    <div>
                      <div className="text-[#0F172A] font-bold text-sm" style={{ fontFamily: "var(--font-heading)" }}>
                        Call Divo
                      </div>
                      <div className="text-slate-600 text-xs">{SITE_CONFIG.phone}</div>
                    </div>
                  </div>
                  <div className="w-8 h-8 shrink-0 rounded-full bg-white border border-slate-200 text-[#0F172A] flex items-center justify-center group-hover:bg-[#0F172A] group-hover:text-white transition-all">
                    <HiArrowUpRight size={15} />
                  </div>
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
