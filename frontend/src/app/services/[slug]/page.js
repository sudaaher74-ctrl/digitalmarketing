import { notFound } from "next/navigation";
import Link from "next/link";
import QuoteEstimator from "@/components/ui/QuoteEstimator";
import { SITE_CONFIG } from "@/lib/constants";

const SERVICE_DETAILS = {
  "web-development": {
    title: "Website Development",
    metaDescription: "Fast, mobile-first websites and online stores built with Next.js and React for businesses in Mumbai and Navi Mumbai, tailored to your brand.",
    eyebrow: "Custom Web Engineering",
    headline: "High-converting websites built for speed, SEO, and growth.",
    description:
      "From custom business websites and portfolios to full-stack e-commerce platforms, we engineer fast, mobile-first Next.js and React web experiences tailored to your brand.",
    whyDivo:
      "Most websites look decent on desktop but fail on mobile speed, Core Web Vitals, and Google indexability. At Divo, we engineer every site from the ground up with Next.js, clean semantic HTML, structured JSON-LD schema, and frictionless WhatsApp/call conversion flows. Our builds power global SaaS platforms like Reigel (15,000+ Google clicks), B2B marketplaces like Beupros (4,200+ SKUs), and high-converting local businesses across Mumbai and Navi Mumbai.",
    deliverables: [
      { title: "Custom UI/UX Design", desc: "Bespoke layouts crafted around your brand identity and customer journey." },
      { title: "Next.js & React Architecture", desc: "Lightning-fast page loads, SSR/SSG SEO performance, and clean maintainable code." },
      { title: "Mobile-First Responsiveness", desc: "Pixel-perfect layouts tested across mobile phones, tablets, and desktops." },
      { title: "Analytics & Conversion Tracking", desc: "GA4, pixel integration, and direct WhatsApp/lead capture flows built in." },
    ],
    faqs: [
      {
        q: "What is the cost of website development in Mumbai & Navi Mumbai?",
        a: "Custom business websites start around ₹15,000–₹35,000, while e-commerce stores and B2B marketplaces range from ₹40,000–₹95,000+ depending on features and integrations.",
      },
      {
        q: "How long does it take to launch a custom website?",
        a: "Most business and portfolio websites launch within 2–3 weeks, including mobile optimization, SEO setup, and Google Analytics integration.",
      },
    ],
  },
  "seo-optimization": {
    title: "SEO Optimization",
    eyebrow: "Organic Search Growth",
    headline: "Rank higher on Google and capture high-intent organic traffic.",
    description:
      "We combine technical SEO audits, on-page optimization, local Mumbai & India search targeting, and structured schema markup to drive sustainable rankings.",
    whyDivo:
      "Good SEO isn't guesswork—it is a measurable engineering and content system. Using our own Reigel AI SEO platform alongside Google Search Console and GA4, we fix crawl bottlenecks, optimize metadata, build local entity authority, and target commercial-intent keywords. That same system ranked MilquuFresh across Navi Mumbai within 4 months, drives steady leads for Drona Archery Academy across 7+ Navi Mumbai nodes, and scales BrandKettle Pan-India.",
    deliverables: [
      { title: "Technical SEO Audits", desc: "Core Web Vitals, crawlability, sitemaps, canonicals, and clean URL structure." },
      { title: "On-Page & Keyword Strategy", desc: "Targeted headings, metadata, and search-intent content optimization." },
      { title: "Local SEO & Google Business", desc: "Dominate local map packs and regional searches in Mumbai and across India." },
      { title: "Schema & Rich Snippets", desc: "JSON-LD structured data for Organization, FAQ, and Service rich results." },
    ],
    faqs: [
      {
        q: "How long does SEO take to show ranking results?",
        a: "Most local businesses in Mumbai and Navi Mumbai see measurable ranking and traffic improvements within 3–4 months, as demonstrated by MilquuFresh.",
      },
      {
        q: "Do you optimize for AI search engines like ChatGPT and Gemini too?",
        a: "Yes. We structure clear entity data, FAQs, and authoritative service/location pages so your brand is discoverable on Google as well as AI assistants.",
      },
    ],
  },
  "google-ads": {
    title: "Google Ads Management",
    eyebrow: "Performance Advertising",
    headline: "ROI-focused ad campaigns that turn clicks into qualified leads.",
    description:
      "We manage search, display, and conversion-focused Google Ads campaigns with tight keyword targeting, landing page alignment, and continuous A/B optimization.",
    whyDivo:
      "Running ads without conversion-ready landing pages wastes budget. We align every Google Ads campaign with high-speed landing pages, exact-match commercial keywords ('best', 'near me', 'cost'), negative keyword filtering, and WhatsApp/phone conversion tracking. Whether you need immediate leads in Mumbai and Navi Mumbai or Pan-India e-commerce sales, every rupee is tracked against real inquiries.",
    deliverables: [
      { title: "Search & Lead Campaigns", desc: "High-intent keyword bidding designed to lower cost-per-lead." },
      { title: "Landing Page Alignment", desc: "Dedicated conversion pages matched to ad copy for higher Quality Scores." },
      { title: "Conversion & Call Tracking", desc: "Full visibility into which keywords and ads generate real inquiries." },
      { title: "Weekly Optimization", desc: "Negative keyword pruning, bid tuning, and ad copy testing." },
    ],
    faqs: [
      {
        q: "How soon can Google Ads start generating leads?",
        a: "Once your campaign and landing page go live, qualified search clicks and WhatsApp/phone inquiries typically start arriving within the first 48–72 hours.",
      },
      {
        q: "Do you manage both the ad spend strategy and landing pages?",
        a: "Yes—we design and optimize the landing pages as well so your Quality Score stays high and cost-per-lead stays low.",
      },
    ],
  },
  "social-media-marketing": {
    title: "Social Media Marketing",
    eyebrow: "Brand Community & Reach",
    headline: "Grow an engaged audience across Instagram, Facebook, and LinkedIn.",
    description:
      "We craft scroll-stopping visual content, reels, and targeted social campaigns that build brand authority and drive consistent inbound inquiries.",
    whyDivo:
      "Social media should do more than collect likes—it should build trust and drive people to your website or WhatsApp. We combine crisp visual storytelling, short-form video hooks, and targeted Meta/LinkedIn retargeting so prospects who visit your website see your brand everywhere. From D2C consumer brands to B2B companies, we turn social attention into measurable pipeline.",
    deliverables: [
      { title: "Content Calendar & Creative", desc: "Cohesive posts, carousels, and short-form video tailored to your audience." },
      { title: "Meta Ads & Retargeting", desc: "Targeted Instagram and Facebook campaigns to reach ready-to-buy customers." },
      { title: "LinkedIn B2B Positioning", desc: "Executive and brand storytelling for B2B leads and partnerships." },
      { title: "Monthly Growth Reporting", desc: "Clear metrics on reach, engagement, and lead attribution." },
    ],
    faqs: [
      {
        q: "Which platforms do you focus on?",
        a: "We focus primarily on Instagram and Facebook for D2C, retail, and local service brands, and LinkedIn for B2B and SaaS growth.",
      },
      {
        q: "Do you handle both organic content and paid Meta Ads?",
        a: "Yes, we create your visual content calendar and run targeted Meta Ads and website retargeting campaigns.",
      },
    ],
  },
  "branding-design": {
    title: "Branding & Design",
    eyebrow: "Visual Identity",
    headline: "Memorable brand identities that make you impossible to ignore.",
    description:
      "From distinctive logos and color systems to product packaging and digital brand guidelines, we give your business a cohesive, premium visual presence.",
    whyDivo:
      "Customers judge credibility in the first 3 seconds. We design clean, memorable brand identities, UI/UX systems, and packaging that look equally sharp on a mobile screen, a product bottle, or a billboard. From D2C dairy branding for MilquuFresh and export packaging for Aiva Enterprises to modern SaaS UI for Reigel, our design work helps brands command higher trust and stronger conversion rates.",
    deliverables: [
      { title: "Logo & Brand Marks", desc: "Distinctive, scalable logos crafted to work across web, print, and social." },
      { title: "Color & Typography Systems", desc: "Cohesive palettes and font pairings built for clarity and recognition." },
      { title: "Packaging & Collateral", desc: "Print-ready packaging, labels, and pitch decks that elevate your product." },
      { title: "Brand Guidelines", desc: "Clear rules so your brand stays consistent across every touchpoint." },
    ],
    faqs: [
      {
        q: "What deliverables are included in a branding package?",
        a: "You receive vector logo files (SVG, PNG, PDF), your color palette, typography pairing, social media templates, and brand usage guidelines.",
      },
      {
        q: "Can you redesign an existing brand and website together?",
        a: "Yes, most clients pair a visual brand refresh with a new Next.js website so the entire customer experience feels unified.",
      },
    ],
  },
  "content-marketing": {
    title: "Content Marketing",
    eyebrow: "Authority & Organic Reach",
    headline: "Strategic content that educates, ranks, and converts.",
    description:
      "We produce SEO-driven articles, website copy, and conversion messaging that build trust with your audience and fuel long-term organic growth.",
    whyDivo:
      "Generic AI filler doesn't rank or persuade real buyers. We write clear, conversion-focused website copy, local landing pages, and research-backed SEO articles built around real buyer questions and proven case studies. Every piece of content is structured with clean headings, internal links, and schema markup so it ranks on Google, gets cited by AI assistants, and turns readers into inquiries.",
    deliverables: [
      { title: "Conversion Website Copy", desc: "Clear, persuasive messaging for hero sections, services, and landing pages." },
      { title: "SEO Blog & Articles", desc: "Research-backed articles targeting high-value industry search queries." },
      { title: "Case Study Storytelling", desc: "Outcome-focused project breakdowns that prove your expertise." },
      { title: "Content Strategy", desc: "Topic clusters and publishing roadmaps aligned with business goals." },
    ],
    faqs: [
      {
        q: "How does content marketing help my website rank?",
        a: "Targeted guides, local pages, and case studies capture commercial and informational searches, strengthening your site's topical authority and internal linking.",
      },
      {
        q: "Do you write website copy as well as blog articles?",
        a: "Yes—we write conversion copy for landing pages, service pages, and ongoing SEO blog articles.",
      },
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
    title: `${service.title} in Mumbai & Navi Mumbai | Divo`,
    description: service.metaDescription || service.description,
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
    "@graph": [
      {
        "@type": "Service",
        name: service.title,
        provider: {
          "@type": "ProfessionalService",
          name: "Divo",
          url: SITE_CONFIG.url,
        },
        areaServed: "India",
        description: service.description,
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: SITE_CONFIG.url },
          { "@type": "ListItem", position: 2, name: service.title, item: `${SITE_CONFIG.url}/services/${slug}` },
        ],
      },
      {
        "@type": "FAQPage",
        mainEntity: service.faqs.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
      },
    ],
  };

  return (
    <div className="pt-28 sm:pt-32 pb-20 bg-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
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

        {/* Why Divo Section */}
        <div className="mb-12">
          <h2
            className="text-2xl sm:text-3xl font-bold text-[#0F172A] mb-3"
            style={{ fontFamily: "var(--font-heading)" }}
          >
            Why choose Divo for {service.title}?
          </h2>
          <p className="text-slate-600 text-base leading-relaxed max-w-3xl">
            {service.whyDivo}
          </p>
        </div>

        <h2
          className="text-2xl sm:text-3xl font-bold text-[#0F172A] mb-6"
          style={{ fontFamily: "var(--font-heading)" }}
        >
          What&apos;s Included
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-12">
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

        {/* 3-Step Process */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-12">
          {[
            { step: "01", title: "Audit & Strategy", desc: "We review your goals, competitors, and current technical setup." },
            { step: "02", title: "Build & Optimize", desc: "Clean execution focused on mobile speed, SEO, and conversions." },
            { step: "03", title: "Measure & Scale", desc: "Ongoing tracking via GSC, GA4, and Reigel to compound results." },
          ].map((p) => (
            <div key={p.step} className="rounded-2xl bg-[#F8FAFC] border border-slate-200/80 p-5">
              <div className="text-xs font-bold text-[#2563EB] mb-1" style={{ fontFamily: "var(--font-heading)" }}>
                STEP {p.step}
              </div>
              <div className="text-base font-bold text-[#0F172A] mb-1" style={{ fontFamily: "var(--font-heading)" }}>
                {p.title}
              </div>
              <p className="text-slate-600 text-xs sm:text-sm leading-relaxed">{p.desc}</p>
            </div>
          ))}
        </div>

        <QuoteEstimator />

        {/* Service FAQs */}
        <div className="mt-12">
          <h2
            className="text-2xl sm:text-3xl font-bold text-[#0F172A] mb-5"
            style={{ fontFamily: "var(--font-heading)" }}
          >
            Frequently Asked Questions
          </h2>
          <div className="space-y-3">
            {service.faqs.map((f) => (
              <div key={f.q} className="rounded-2xl bg-[#F8FAFC] border border-slate-200/80 p-6">
                <h3 className="text-base font-bold text-[#0F172A] mb-1.5" style={{ fontFamily: "var(--font-heading)" }}>
                  {f.q}
                </h3>
                <p className="text-slate-600 text-sm leading-relaxed">{f.a}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
