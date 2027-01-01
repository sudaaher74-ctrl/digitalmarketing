"use client";

import Image from "next/image";
import Link from "next/link";
import { SITE_CONFIG } from "@/lib/constants";

const columns = [
  {
    title: "Company",
    links: [
      { label: "About", href: "/about" },
      { label: "Services", href: "/#services" },
      { label: "Projects", href: "/projects" },
      { label: "Blog", href: "/blog" },
      { label: "Navi Mumbai", href: "/digital-marketing-agency-navi-mumbai" },
      { label: "Mumbai", href: "/locations/mumbai" },
      { label: "Process", href: "/#process" },
    ],
  },
  {
    title: "Services",
    links: [
      { label: "Web Development Navi Mumbai", href: "/web-development-navi-mumbai" },
      { label: "Marketing Agency Navi Mumbai", href: "/digital-marketing-agency-navi-mumbai" },
      { label: "SEO Agency Navi Mumbai", href: "/seo-agency-navi-mumbai" },
      { label: "Google Ads Navi Mumbai", href: "/google-ads-agency-navi-mumbai" },
      { label: "Performance Marketing", href: "/services/performance-marketing" },
      { label: "E-Commerce Navi Mumbai", href: "/ecommerce-development-navi-mumbai" },
    ],
  },
  {
    title: "Connect",
    links: [
      { label: "Reigel AI SEO", href: "https://reigel.in", external: true },
      { label: "Interior Designers", href: "/industries/interior-designers" },
      { label: "B2B E-Commerce", href: "/industries/b2b-ecommerce" },
      { label: "Academies & Coaching", href: "/industries/academies-coaching" },
      { label: "WhatsApp", href: SITE_CONFIG.whatsappUrl },
      { label: "Call us", href: `tel:+${SITE_CONFIG.whatsapp}` },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="bg-white border-t border-slate-200/80 pt-16">
      <div className="container">
        <div className="grid grid-cols-1 md:grid-cols-[2fr_1fr_1fr_1fr] gap-10 pb-14">
          <div>
            <Link href="/" className="inline-flex items-center gap-2.5 mb-4">
              <span className="relative block w-9 h-9 shrink-0">
                <Image src="/divo-bird.png" alt="Divo logo" fill sizes="36px" className="object-contain" />
              </span>
              <span className="text-lg font-bold text-[#0F172A]" style={{ fontFamily: "var(--font-heading)" }}>
                Divo
              </span>
            </Link>
            <p className="text-slate-500 text-[15px] max-w-[270px] leading-relaxed">
              Digital marketing &amp; web solutions for brands that refuse to blend in.
            </p>
          </div>

          {columns.map((col) => (
            <div key={col.title}>
              <h4
                className="uppercase text-slate-400 mb-4"
                style={{ fontFamily: "var(--font-heading)", fontSize: 11, letterSpacing: "1.5px", fontWeight: 600 }}
              >
                {col.title}
              </h4>
              {col.links.map((l) => (
                <a
                  key={l.label}
                  href={l.href}
                  className="block text-slate-600 text-[14.5px] py-1.5 hover:text-[#2563EB] transition-colors"
                >
                  {l.label}
                </a>
              ))}
            </div>
          ))}
        </div>

        <div className="flex flex-col sm:flex-row justify-between gap-3 py-6 border-t border-slate-200/80">
          <div className="flex flex-wrap items-center gap-4 text-slate-400 text-[13px]">
            <span>© {new Date().getFullYear()} Divo. All rights reserved.</span>
            <Link href="/privacy-policy" className="hover:text-[#2563EB] transition-colors">
              Privacy Policy
            </Link>
            <span>
              SEO monitored with{" "}
              <a
                href="https://reigel.in"
                target="_blank"
                rel="noopener noreferrer"
                className="text-slate-600 font-medium hover:text-[#2563EB] transition-colors"
              >
                Reigel
              </a>
            </span>
          </div>
          <span className="text-slate-400 text-[13px]">Mumbai · Navi Mumbai · Pan-India</span>
        </div>
      </div>
    </footer>
  );
}
