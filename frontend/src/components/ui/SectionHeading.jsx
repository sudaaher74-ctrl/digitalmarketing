"use client";

import { motion } from "framer-motion";

export default function SectionHeading({ number, title, subtitle, lede, center = false }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.5 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className={`mb-10 sm:mb-14 ${center ? "text-center max-w-2xl mx-auto" : ""} ${
        lede ? "grid md:grid-cols-2 gap-6 md:gap-10 items-end" : ""
      }`}
    >
      <div>
        <span className="label block">
          {number ? `${number} — ` : ""}
          {subtitle}
        </span>
        <h2
          className="mt-3 sm:mt-4 text-[var(--text)] font-bold"
          style={{
            fontFamily: "var(--font-heading)",
            fontSize: "clamp(30px, 4.4vw, 50px)",
            letterSpacing: "-0.03em",
          }}
        >
          {title}
        </h2>
      </div>
      {lede && (
        <p className="text-[var(--muted)] text-base sm:text-lg max-w-md md:justify-self-end">
          {lede}
        </p>
      )}
    </motion.div>
  );
}
