import { notFound } from "next/navigation";
import Link from "next/link";
import QuoteEstimator from "@/components/ui/QuoteEstimator";
import { SITE_CONFIG } from "@/lib/constants";

const SERVICE_DETAILS = {
  "web-development": {
    title: "Website Development",
    eyebrow: "Custom Web Engineering",
    headline: "High-converting websites built for speed, SEO, and growth.",
    description:
      "From custom business websites and portfolios to full-stack e-commerce platforms, we engineer fast, mobile-first Next.js and React web experiences tailored to your brand.",
    deliverables: [
      { title: "Custom UI/UX Design", desc: "Bespoke layouts crafted around your brand identity and customer journey." },
      { title: "Next.js & React Architecture", desc: "Lightning-fast page loads, SSR/SSG SEO performance, and clean maintainable code." },
      { title: "Mobile-First Responsiveness", desc: "Pixel-perfect layouts tested across mobile phones, tablets, and desktops." },
      { title: "Analytics & Conversion Tracking", desc: "GA4, pixel integration, and direct WhatsApp/lead capture flows built in." },
    ],
  },
  "seo-optimization": {
    title: "SEO Optimization",
    eyebrow: "Organic Search Growth",
    headline: "Rank higher on Google and capture high-intent organic traffic.",
    description:
      "We combine technical SEO audits, on-page optimization, local Mumbai & India search targeting, and structured schema markup to drive sustainable rankings.",
    deliverables: [
      { title: "Technical SEO Audits", desc: "Core Web Vitals, crawlability, sitemaps, canonicals, and clean URL structure." },
      { title: "On-Page & Keyword Strategy", desc: "Targeted headings, metadata, and search-intent content optimization." },
      { title: "Local SEO & Google Business", desc: "Dominate local map packs and regional searches in Mumbai and across India." },
      { title: "Schema & Rich Snippets", desc: "JSON-LD structured data for Organization, FAQ, and Service rich results." },
    ],
  },
  "google-ads": {
    title: "Google Ads Management",
    eyebrow: "Performance Advertising",
    headline: "ROI-focused ad campaigns that turn clicks into qualified leads.",
    description:
      "We manage search, display, and conversion-focused Google Ads campaigns with tight keyword targeting, landing page alignment, and continuous A/B optimization.",
    deliverables: [
      { title: "Search & Lead Campaigns", desc: "High-intent keyword bidding designed to lower cost-per-lead." },
      { title: "Landing Page Alignment", desc: "Dedicated conversion pages matched to ad copy for higher Quality Scores." },
      { title: "Conversion & Call Tracking", desc: "Full visibility into which keywords and ads generate real inquiries." },
      { title: "Weekly Optimization", desc: "Negative keyword pruning, bid tuning, and ad copy testing." },
    ],
  },
  "social-media-marketing": {
    title: "Social Media Marketing",
    eyebrow: "Brand Community & Reach",
    headline: "Grow an engaged audience across Instagram, Facebook, and LinkedIn.",
    description:
      "We craft scroll-stopping visual content, reels, and targeted social campaigns that build brand authority and drive consistent inbound inquiries.",
    deliverables: [
      { title: "Content Calendar & Creative", desc: "Cohesive posts, carousels, and short-form video tailored to your audience." },
      { title: "Meta Ads & Retargeting", desc: "Targeted Instagram and Facebook campaigns to reach ready-to-buy customers." },
      { title: "LinkedIn B2B Positioning", desc: "Executive and brand storytelling for B2B leads and partnerships." },
      { title: "Monthly Growth Reporting", desc: "Clear metrics on reach, engagement, and lead attribution." },
    ],
  },
  "branding-design": {
    title: "Branding & Design",
    eyebrow: "Visual Identity",
    headline: "Memorable brand identities that make you impossible to ignore.",
    description:
      "From distinctive logos and color systems to product packaging and digital brand guidelines, we give your business a cohesive, premium visual presence.",
    deliverables: [
      { title: "Logo & Brand Marks", desc: "Distinctive, scalable logos crafted to work across web, print, and social." },
      { title: "Color & Typography Systems", desc: "Cohesive palettes and font pairings built for clarity and recognition." },
      { title: "Packaging & Collateral", desc: "Print-ready packaging, labels, and pitch decks that elevate your product." },
      { title: "Brand Guidelines", desc: "Clear rules so your brand stays consistent across every touchpoint." },
    ],
  },
  "content-marketing": {
    title: "Content Marketing",
    eyebrow: "Authority & Organic Reach",
    headline: "Strategic content that educates, ranks, and converts.",
    description:
      "We produce SEO-driven articles, website copy, and conversion messaging that build trust with your audience and fuel long-term organic growth.",
    deliverables: [
      { title: "Conversion Website Copy", desc: "Clear, persuasive messaging for hero sections, services, and landing pages." },
      { title: "SEO Blog & Articles", desc: "Research-backed articles targeting high-value industry search queries." },
      { title: "Case Study Storytelling", desc: "Outcome-focused project breakdowns that prove your expertise." },
      { title: "Content Strategy", desc: "Topic clusters and publishing roadmaps aligned with business goals." },
    ],
  },
};

export function generateStaticParams() {
  return Object.keys(SERVICE_DETAILS).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const service = SERVICE_DETAILS[slug];
  if (!service) return { title: "Not Found" };

  return {
    title: `${service.title} in Mumbai | Divo`,
    description: service.description,
    alternates: { canonical: `/services/${slug}` },
    openGraph: {
      title: `${service.title} | Divo`,
      description: service.description,
      url: `/services/${slug}`,
      images: [{ url: "/divo-logo.jpg", width: 1024, height: 683, alt: `${service.title} by Divo` }],
    },
  };
}

export default async function ServiceDetailPage({ params }) {
  const { slug } = await params;
  const service = SERVICE_DETAILS[slug];
  if (!service) notFound();

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.title,
    provider: {
      "@type": "Organization",
      name: "Divo",
      url: SITE_CONFIG.url,
    },
    areaServed: "India",
    description: service.description,
  };

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SITE_CONFIG.url },
      { "@type": "ListItem", position: 2, name: service.title, item: `${SITE_CONFIG.url}/services/${slug}` },
    ],
  };

  return (
    <div className="pt-28 sm:pt-32 pb-20 bg-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <div className="container max-w-[1040px]">
        <Link
          href="/#services"
          className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-slate-500 hover:text-[#2563EB] transition-colors mb-8"
          style={{ fontFamily: "var(--font-heading)" }}
        >
          ← All Services
        </Link>

        <div className="rounded-3xl bg-[#F8FAFC] border border-slate-200/80 p-7 sm:p-12 mb-12">
          <span
            className="inline-block uppercase px-3 py-1 rounded-full bg-blue-50 text-[#2563EB] text-[11px] font-semibold tracking-wider mb-4"
            style={{ fontFamily: "var(--font-heading)" }}
          >
            {service.eyebrow}
          </span>
          <h1
            className="text-[#0F172A] font-bold mb-4"
            style={{
              fontFamily: "var(--font-heading)",
              fontSize: "clamp(32px, 5vw, 54px)",
              lineHeight: 1.06,
              letterSpacing: "-0.03em",
            }}
          >
            {service.headline}
          </h1>
          <p className="text-slate-600 text-base sm:text-lg leading-relaxed max-w-2xl mb-8">
            {service.description}
          </p>
          <div className="flex flex-wrap gap-3">
            <a
              href={SITE_CONFIG.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-lime"
            >
              Get a Free Consultation ↗
            </a>
            <Link href="/projects" className="btn-outline">
              View Case Studies
            </Link>
          </div>
        </div>

        <h2
          className="text-2xl sm:text-3xl font-bold text-[#0F172A] mb-6"
          style={{ fontFamily: "var(--font-heading)" }}
        >
          What&apos;s Included
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {service.deliverables.map((d) => (
            <div
              key={d.title}
              className="rounded-2xl bg-white border border-slate-200/80 p-6 shadow-xs"
            >
              <div className="w-7 h-7 rounded-full bg-[#10D95E] text-white grid place-items-center text-xs font-bold mb-4">
                ✓
              </div>
              <h3
                className="text-lg font-bold text-[#0F172A] mb-1.5"
                style={{ fontFamily: "var(--font-heading)" }}
              >
                {d.title}
              </h3>
              <p className="text-slate-600 text-sm leading-relaxed">{d.desc}</p>
            </div>
          ))}
        </div>

        <QuoteEstimator />
      </div>
    </div>
  );
}
