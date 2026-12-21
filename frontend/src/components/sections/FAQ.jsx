"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import SectionHeading from "@/components/ui/SectionHeading";
import { FAQ_DATA } from "@/lib/constants";

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(0);
  const toggle = (i) => setOpenIndex(openIndex === i ? null : i);

  return (
    <section id="faq" className="section bg-white">
      <div className="container max-w-[860px]">
        <SectionHeading
          number="06"
          subtitle="FAQ"
          title="Questions, answered"
          center
        />

        <div className="flex flex-col gap-3.5">
          {FAQ_DATA.map((faq, i) => {
            const open = openIndex === i;
            return (
              <div
                key={i}
                className={`rounded-2xl border transition-all duration-300 ${
                  open
                    ? "bg-white border-slate-300 shadow-[0_12px_32px_-10px_rgba(15,23,42,0.08)]"
                    : "bg-[#F8FAFC] border-slate-200/80 hover:border-slate-300"
                }`}
              >
                <button
                  onClick={() => toggle(i)}
                  aria-expanded={open}
                  className="w-full flex items-center justify-between gap-5 px-6 sm:px-7 py-5 text-left cursor-pointer"
                >
                  <span
                    className="text-[#0F172A]"
                    style={{
                      fontFamily: "var(--font-heading)",
                      fontWeight: 600,
                      fontSize: "clamp(17px, 2vw, 20px)",
                      letterSpacing: "-0.02em",
                    }}
                  >
                    {faq.question}
                  </span>
                  <span
                    className={`shrink-0 w-9 h-9 rounded-full grid place-items-center text-lg font-bold transition-all duration-300 ${
                      open
                        ? "bg-[#D8FF5E] text-[#0F172A] rotate-45"
                        : "bg-white text-[#0F172A] border border-slate-200"
                    }`}
                  >
                    +
                  </span>
                </button>
                <AnimatePresence initial={false}>
                  {open && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: "easeInOut" }}
                      className="overflow-hidden"
                    >
                      <p className="text-slate-600 text-[15px] leading-relaxed px-6 sm:px-7 pb-6 max-w-[680px]">
                        {faq.answer}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
