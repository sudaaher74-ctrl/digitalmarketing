"use client";

import { useState } from "react";
import { SITE_CONFIG } from "@/lib/constants";

const PROJECT_TYPES = [
  { id: "website", label: "Business Website", min: 15000, max: 35000, weeks: "2–3 Weeks" },
  { id: "ecommerce", label: "E-Commerce / SaaS", min: 40000, max: 95000, weeks: "4–6 Weeks" },
  { id: "seo", label: "Local & Technical SEO", min: 12000, max: 25000, weeks: "Monthly Retainer" },
  { id: "bundle", label: "Website + SEO Growth", min: 28000, max: 60000, weeks: "3–4 Weeks + SEO" },
];

const SCOPES = [
  { id: "local", label: "Mumbai / Navi Mumbai", mult: 1 },
  { id: "india", label: "Pan-India", mult: 1.25 },
  { id: "global", label: "Global / US", mult: 1.5 },
];

export default function QuoteEstimator() {
  const [typeId, setTypeId] = useState("website");
  const [scopeId, setScopeId] = useState("local");

  const selectedType = PROJECT_TYPES.find((t) => t.id === typeId) || PROJECT_TYPES[0];
  const selectedScope = SCOPES.find((s) => s.id === scopeId) || SCOPES[0];

  const minPrice = Math.round((selectedType.min * selectedScope.mult) / 1000) * 1000;
  const maxPrice = Math.round((selectedType.max * selectedScope.mult) / 1000) * 1000;

  const msg = encodeURIComponent(
    `Hi Divo, I used your estimator for: ${selectedType.label} (${selectedScope.label}). Estimated range: ₹${minPrice.toLocaleString("en-IN")}–₹${maxPrice.toLocaleString("en-IN")}. Let's discuss!`
  );

  const handleTrack = () => {
    if (typeof window !== "undefined" && typeof window.gtag === "function") {
      window.gtag("event", "quote_estimate_whatsapp", {
        event_category: "engagement",
        event_label: `${selectedType.id}_${selectedScope.id}`,
      });
    }
  };

  return (
    <div className="rounded-3xl bg-[#F8FAFC] border border-slate-200/80 p-6 sm:p-9 my-12">
      <div className="grid lg:grid-cols-12 gap-8 items-center">
        <div className="lg:col-span-7 space-y-5">
          <div>
            <span
              className="text-[11px] uppercase tracking-wider font-semibold text-[#2563EB] block mb-1"
              style={{ fontFamily: "var(--font-heading)" }}
            >
              Instant Quote Estimator
            </span>
            <h3
              className="text-2xl font-bold text-[#0F172A]"
              style={{ fontFamily: "var(--font-heading)" }}
            >
              Estimate your project investment
            </h3>
          </div>

          <div>
            <div className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">
              1. What do you need?
            </div>
            <div className="flex flex-wrap gap-2">
              {PROJECT_TYPES.map((t) => (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setTypeId(t.id)}
                  className={`px-3.5 py-2 rounded-full text-xs font-semibold transition-colors cursor-pointer ${
                    typeId === t.id
                      ? "bg-[#2563EB] text-white"
                      : "bg-white text-slate-700 border border-slate-200 hover:border-slate-300"
                  }`}
                >
                  {t.label}
                </button>
              ))}
            </div>
          </div>

          <div>
            <div className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">
              2. Target Market
            </div>
            <div className="flex flex-wrap gap-2">
              {SCOPES.map((s) => (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => setScopeId(s.id)}
                  className={`px-3.5 py-2 rounded-full text-xs font-semibold transition-colors cursor-pointer ${
                    scopeId === s.id
                      ? "bg-[#2563EB] text-white"
                      : "bg-white text-slate-700 border border-slate-200 hover:border-slate-300"
                  }`}
                >
                  {s.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="lg:col-span-5 rounded-2xl bg-white border border-slate-200/80 p-6 shadow-xs">
          <div className="text-xs text-slate-500 font-medium mb-1">Estimated Range</div>
          <div
            className="text-2xl sm:text-3xl font-bold text-[#0F172A] mb-1"
            style={{ fontFamily: "var(--font-heading)", letterSpacing: "-0.02em" }}
          >
            ₹{minPrice.toLocaleString("en-IN")} – ₹{maxPrice.toLocaleString("en-IN")}
          </div>
          <div className="text-xs text-slate-500 mb-5">
            Typical timeline: <strong className="text-slate-700">{selectedType.weeks}</strong>
          </div>

          <a
            href={`https://wa.me/${SITE_CONFIG.whatsapp}?text=${msg}`}
            target="_blank"
            rel="noopener noreferrer"
            onClick={handleTrack}
            className="btn-lime w-full justify-center !py-3 !text-xs uppercase tracking-wider"
          >
            Get Exact Quote on WhatsApp ↗
          </a>
        </div>
      </div>
    </div>
  );
}
