import Link from "next/link";
import CaseStudies from "@/components/sections/CaseStudies";
import GalaxyBackground from "@/components/ui/GalaxyBackground";
import { SITE_CONFIG } from "@/lib/constants";

export const metadata = {
  alternates: { canonical: "/projects" },
  title: "Portfolio & Case Studies | Apps, Software, Web & SEO by Divo",
  description:
    "Explore Divo's portfolio of apps, custom software, websites, B2B marketplaces, SaaS platforms, and local SEO case studies across Navi Mumbai, Mumbai, and India.",
  openGraph: {
    title: "Portfolio & Case Studies | Apps, Software, Web & SEO by Divo",
    description:
      "Explore Divo's portfolio of apps, custom software, websites, e-commerce stores, and digital marketing case studies.",
    url: "/projects",
    images: [{ url: "/divo-logo.jpg", width: 1024, height: 683, alt: "Divo Case Studies" }],
  },
};

export default function ProjectsPage() {
  return (
    <div className="pt-28 sm:pt-32 pb-12 relative min-h-screen overflow-hidden bg-white">
      <GalaxyBackground />
      <div className="relative z-10">
        <div className="container">
          <div className="rounded-3xl bg-[#F8FAFC] border border-slate-200/80 p-7 sm:p-12 mb-4">
            <span
              className="inline-block uppercase px-3 py-1 rounded-full bg-blue-50 text-[#2563EB] text-[11px] font-semibold tracking-wider mb-4"
              style={{ fontFamily: "var(--font-heading)" }}
            >
              Portfolio &amp; Verified Outcomes
            </span>
            <h1
              className="text-[#0F172A] font-bold mb-4"
              style={{
                fontFamily: "var(--font-heading)",
                fontSize: "clamp(32px, 4.8vw, 54px)",
                lineHeight: 1.06,
                letterSpacing: "-0.03em",
              }}
            >
              Apps, Software, Websites &amp; SEO Case Studies.
            </h1>
            <p className="text-slate-600 text-base sm:text-lg leading-relaxed max-w-3xl mb-6">
              Our work includes ArcherX AI for archery scoring and practice journals, personal apps like Sankalp for calories, workouts, finance, and daily activities, custom business software, Next.js and React websites, and SEO. Brandkettle Buildspaces connects CAD takeoff, BOQ costing, and quotations for commercial interiors and facades. From global SaaS platforms like Reigel (15,000+ Google clicks) and B2B marketplaces like Beupros (4,200+ salon SKUs) to local growth stories like MilquuFresh (ranked in Navi Mumbai in 4 months) and Drona Archery Academy (generating leads across Panvel, Kharghar, Belapur, Nerul, and Vashi), our work is measured by real traffic and revenue.
            </p>
            <div className="flex flex-wrap items-center gap-3">
              <a
                href={SITE_CONFIG.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-lime !py-2.5 !px-5 !text-xs uppercase tracking-wider"
              >
                Start Your Project ↗
              </a>
              <Link href="/about" className="btn-outline !py-2.5 !px-5 !text-xs uppercase tracking-wider">
                Meet the Divo Team
              </Link>
              <Link href="/locations/navi-mumbai" className="btn-outline !py-2.5 !px-5 !text-xs uppercase tracking-wider">
                Navi Mumbai SEO
              </Link>
              <Link href="/services/seo-optimization" className="btn-outline !py-2.5 !px-5 !text-xs uppercase tracking-wider">
                SEO Optimization
              </Link>
            </div>
          </div>
        </div>

        <CaseStudies showFilters />
      </div>
    </div>
  );
}
