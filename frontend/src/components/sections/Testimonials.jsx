"use client";

import { motion } from "framer-motion";
import SectionHeading from "@/components/ui/SectionHeading";
import { TESTIMONIALS } from "@/lib/constants";

const AVATAR_BG = ["#10D95E", "#8B5CF6", "#06B6D4"];

export default function Testimonials() {
  return (
    <section id="testimonials" className="section">
      <div className="container">
        <SectionHeading
          number="05"
          subtitle="Testimonials"
          title="Don't take our word for it"
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {TESTIMONIALS.map((t, i) => {
            const initials = t.name.split(" ").map((n) => n[0]).join("").slice(0, 2);
            return (
              <motion.div
                key={t.name}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                className="flex flex-col p-8 rounded-2xl bg-white"
                style={{ border: "1px solid var(--hair)", boxShadow: "0 4px 20px -4px rgba(15, 23, 42, 0.05)" }}
              >
                <div className="mb-5 brand-gradient-text" style={{ letterSpacing: "3px", fontSize: 15 }}>★★★★★</div>
                <p className="text-[var(--muted)] text-base mb-7 flex-1">&ldquo;{t.quote}&rdquo;</p>
                <div className="flex items-center gap-3.5 pt-5" style={{ borderTop: "1px solid var(--hair)" }}>
                  <span
                    className="w-[46px] h-[46px] rounded-xl grid place-items-center text-white"
                    style={{ background: AVATAR_BG[i % 3], fontFamily: "var(--font-heading)", fontWeight: 700, fontSize: 15 }}
                  >
                    {initials}
                  </span>
                  <div>
                    <div className="text-[var(--text)]" style={{ fontFamily: "var(--font-heading)", fontWeight: 600, fontSize: 15 }}>{t.name}</div>
                    <div className="text-[var(--muted)] text-[13px]">{t.role}, {t.company}</div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
