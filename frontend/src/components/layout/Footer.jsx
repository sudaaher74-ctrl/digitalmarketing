"use client";

import Image from "next/image";
import { SITE_CONFIG } from "@/lib/constants";

const columns = [
  {
    title: "Company",
    links: [
      { label: "Services", href: "/#services" },
      { label: "Case Studies", href: "/#case-studies" },
      { label: "Process", href: "/#process" },
    ],
  },
  {
    title: "Services",
    links: [
      { label: "Web Development", href: "/#services" },
      { label: "SEO", href: "/#services" },
      { label: "Google Ads", href: "/#services" },
    ],
  },
  {
    title: "Connect",
    links: [
      { label: "WhatsApp", href: SITE_CONFIG.whatsappUrl },
      { label: "Call us", href: `tel:+${SITE_CONFIG.whatsapp}` },
    ],
  },
];

export default function Footer() {
  return (
    <footer style={{ borderTop: "1px solid var(--hair)", background: "var(--panel)" }} className="pt-[70px]">
      <div className="container">
        <div className="grid grid-cols-1 md:grid-cols-[2fr_1fr_1fr_1fr] gap-10 pb-14">
          <div>
            <div className="flex items-center gap-3 mb-4.5" style={{ marginBottom: 18 }}>
              <span className="relative block w-12 h-12 shrink-0 overflow-hidden rounded-lg bg-white">
      <Image src="/divo-logo.jpg" alt="Divo logo" fill sizes="48px" className="object-cover" />
    </span>
              <span className="text-lg font-semibold text-[var(--text)]" style={{ fontFamily: "var(--font-heading)" }}>Divo</span>
            </div>
            <p className="text-[var(--muted)] text-[15px] max-w-[260px]">
              Digital marketing &amp; web solutions for brands that refuse to blend in.
            </p>
          </div>

          {columns.map((col) => (
            <div key={col.title}>
              <h4 className="uppercase text-[var(--muted-2)] mb-4.5" style={{ fontFamily: "var(--font-heading)", fontSize: 11, letterSpacing: "1.5px", fontWeight: 600, marginBottom: 18 }}>
                {col.title}
              </h4>
              {col.links.map((l) => (
                <a key={l.label} href={l.href} className="block text-[var(--muted)] text-[15px] py-1.5 hover:text-[var(--text)] transition-colors">
                  {l.label}
                </a>
              ))}
            </div>
          ))}
        </div>

        <div className="flex flex-col sm:flex-row justify-between gap-3 py-6" style={{ borderTop: "1px solid var(--hair)" }}>
          <span className="text-[var(--muted-2)] text-[13px]">© {new Date().getFullYear()} Divo. All rights reserved.</span>
          <span className="text-[var(--muted-2)] text-[13px]">Mumbai · Maharashtra · India</span>
        </div>
      </div>
    </footer>
  );
}
