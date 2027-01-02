import { notFound } from "next/navigation";
import Link from "next/link";
import QuoteEstimator from "@/components/ui/QuoteEstimator";
import { SITE_CONFIG } from "@/lib/constants";

const SERVICE_DETAILS = {
  "web-development": {
    title: "Website Development",
    metaDescription: "Fast, mobile-first Next.js websites and online stores built for businesses in Mumbai and Navi Mumbai. Tailored UX, SEO, and lead tracking.",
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
      {
        q: "Why does Divo build with Next.js instead of basic templates?",
        a: "Next.js delivers faster mobile load times, cleaner HTML for Google crawlers, stronger Core Web Vitals, and better conversion rates than bloated drag-and-drop themes.",
      },
      {
        q: "Will my website be SEO-ready and mobile-friendly from day one?",
        a: "Yes. Every build includes mobile-first layouts, clean URLs, XML sitemaps, structured JSON-LD schema, and Google Analytics 4 event tracking.",
      },
      {
        q: "Do you provide ongoing maintenance and updates after launch?",
        a: "Yes—we offer ongoing support for content updates, speed monitoring, security checks, and new landing pages as your business grows.",
      },
    ],
  },
  "seo-optimization": {
    title: "SEO Optimization",
    metaTitle: "SEO Optimization | Divo",
    eyebrow: "Organic Search Growth",
    headline: "Rank higher on Google and capture high-intent organic traffic.",
    description:
      "We combine technical SEO audits, on-page optimization, local Mumbai & India search targeting, and structured schema markup to drive sustainable rankings.",
    whyDivo:
      "Good SEO isn't guesswork—it is a measurable engineering and content system. Using our own Reigel AI SEO platform alongside Google Search Console and GA4, we fix crawl bottlenecks, optimize metadata, build local entity authority, and target commercial-intent keywords. That same system ranked MilquuFresh across Navi Mumbai within 4 months, drives steady leads for Drona Archery Academy across 7+ Navi Mumbai nodes, and scales BrandKettle Pan-India. Most websites see early movement in 3–6 months and stronger, compounding results in 6–12 months depending on competition and starting point.",
    optionsTitle: "SEO Service Options & Commercial Deliverables",
    options: [
      {
        name: "Local SEO for Mumbai & Navi Mumbai",
        price: "₹12,000 – ₹25,000 / month",
        bestFor: "Clinics, coaching academies, interior studios, and local D2C services",
        includes: "Google Business Profile optimization, local node landing pages (Vashi, Nerul, Kharghar, Panvel, Mumbai), LocalBusiness JSON-LD schema, and WhatsApp/call conversion tracking.",
      },
      {
        name: "Technical SEO & Site Recovery Audit",
        price: "₹15,000 – ₹30,000 one-time",
        bestFor: "Existing Next.js, React, WordPress, or Shopify sites with indexing or speed drops",
        includes: "Full Reigel crawl across every URL, Core Web Vitals (LCP/CLS) fixes, canonical & redirect cleanup, XML sitemap repair, and meta title/description optimization.",
      },
      {
        name: "Pan-India & E-Commerce SEO",
        price: "₹25,000 – ₹45,000+ / month",
        bestFor: "B2B marketplaces, SaaS platforms, and multi-city brands across India",
        includes: "Category & product architecture, commercial comparison guides, Search Console query gap expansion, and monthly verified progress reports.",
      },
    ],
    projectBreakdown: {
      client: "MilquuFresh (Navi Mumbai)",
      problem:
        "MilquuFresh launched a daily milk subscription and delivery service in Navi Mumbai with zero organic search visibility and stiff competition from large national delivery apps.",
      whatWeDid:
        "We engineered a fast, mobile-first web platform with subscription, wallet, and delivery workflows, then used our in-house Reigel SEO platform to structure Navi Mumbai search intent, clean metadata, and local schema.",
      whatChanged:
        "MilquuFresh achieved active local search rankings across Navi Mumbai within 4 months alongside an active daily customer subscription platform.",
      href: "/projects/milquu-fresh",
    },
    contactBlock: true,
    deliverables: [
      { title: "Technical SEO Audits", desc: "Core Web Vitals, crawlability, sitemaps, canonicals, and clean URL structure." },
      { title: "On-Page & Keyword Strategy", desc: "Targeted headings, metadata, and search-intent content optimization." },
      { title: "Local SEO & Google Business", desc: "Dominate local map packs and regional searches in Mumbai and across India." },
      { title: "Schema & Structured Data", desc: "JSON-LD structured data for Organization, LocalBusiness, Service, and BreadcrumbList." },
    ],
    faqs: [
      {
        q: "How long does SEO take to show ranking results?",
        a: "Most sites see early movement in 3–6 months and stronger results in 6–12 months. Competition and your starting point affect both.",
      },
      {
        q: "Do you optimize for AI search engines like ChatGPT and Gemini too?",
        a: "Yes. We structure clear entity data, FAQs, and authoritative service/location pages so your brand is discoverable on Google as well as AI assistants.",
      },
      {
        q: "What is included in a Divo technical SEO audit?",
        a: "We audit crawlability, broken links, metadata lengths, Core Web Vitals (LCP/CLS), canonicals, internal linking, and structured schema using Google Search Console, GA4, and Reigel.",
      },
      {
        q: "How is local SEO different from national SEO?",
        a: "Local SEO focuses on Google Business Profile, regional intent ('near me', Mumbai, Navi Mumbai), and local proof, whereas national SEO targets broader category and comparison terms across India.",
      },
      {
        q: "Can you fix SEO on an existing WordPress, Shopify, or React website?",
        a: "Yes—we audit existing sites, resolve indexability and speed bottlenecks, rewrite thin pages, and track every improvement in Search Console.",
      },
    ],
  },
  "google-ads": {
    title: "Google Ads Management",
    metaTitle: "Google Ads Management | Divo",
    eyebrow: "Performance Advertising",
    headline: "ROI-focused ad campaigns that turn clicks into qualified leads.",
    description:
      "We manage search, display, and conversion-focused Google Ads campaigns with tight keyword targeting, landing page alignment, and continuous A/B optimization.",
    whyDivo:
      "Running ads without conversion-ready landing pages wastes budget. We align every Google Ads campaign with high-speed Next.js landing pages, exact-match commercial keywords ('best', 'near me', 'cost', 'agency'), aggressive negative keyword filtering, and WhatsApp/phone conversion tracking in GA4. Whether you are a startup in Mumbai validating demand or a Pan-India B2B brand scaling leads, every rupee is tracked against real inquiries rather than raw clicks.",
    optionsTitle: "Google Ads Campaign Options & Deliverables",
    options: [
      {
        name: "Local Search & Call/WhatsApp Lead Campaigns",
        price: "Management from ₹10,000/mo + Ad Spend",
        bestFor: "Mumbai & Navi Mumbai clinics, academies, interior studios, and local services",
        includes: "Exact & phrase-match commercial keyword bidding, geo-radius targeting (Vashi, Nerul, Kharghar, Panvel, Mumbai), call extensions, and WhatsApp conversion tracking.",
      },
      {
        name: "Startup Launch & Landing Page Funnel",
        price: "₹25,000 – ₹45,000 setup + monthly tuning",
        bestFor: "Startups in Mumbai and India testing new offers or validating cost-per-lead",
        includes: "Dedicated fast-loading conversion landing page, A/B tested ad copy, negative keyword lists, and GA4 lead attribution.",
      },
      {
        name: "Shopping, Display & Retargeting",
        price: "Custom retainer based on SKU count & spend",
        bestFor: "E-commerce stores and high-consideration B2B services",
        includes: "Google Merchant Center feed optimization, remarketing audiences for website visitors, and weekly ROAS & CPA tuning.",
      },
    ],
    projectBreakdown: {
      client: "OS Interior (Mumbai & Navi Mumbai)",
      problem:
        "OS Interior needed a steady pipeline of residential and commercial interior design consultations rather than relying solely on offline referrals.",
      whatWeDid:
        "We rebuilt their portfolio experience for mobile speed and clear project proof, paired it with structured inquiry routes, and aligned search & lead funnels around high-intent design searches.",
      whatChanged:
        "OS Interior recorded +120% qualified leads and +90% consultation bookings with a mobile-ready portfolio that converts visitors into direct inquiries.",
      href: "/projects/os-interior",
    },
    contactBlock: true,
    deliverables: [
      { title: "Search & Lead Campaigns", desc: "High-intent keyword bidding designed to lower cost-per-lead." },
      { title: "Landing Page Alignment", desc: "Dedicated conversion pages matched to ad copy for higher Quality Scores." },
      { title: "Conversion & Call Tracking", desc: "Full visibility into which keywords and ads generate real inquiries." },
      { title: "Weekly Optimization", desc: "Negative keyword pruning, bid tuning, and ad copy testing." },
    ],
    faqs: [
      {
        q: "How do you measure ROI for Google Ads?",
        a: "We track conversion-based metrics—qualified WhatsApp inquiries, phone calls, and form submissions—not just raw clicks or impressions.",
      },
      {
        q: "How is Divo different from national agencies?",
        a: "We provide hyper-local Mumbai and Navi Mumbai market insights, custom conversion landing pages, and dedicated account management without bloated agency retainers.",
      },
      {
        q: "How soon can Google Ads start generating leads?",
        a: "Once your campaign and landing page go live, qualified search clicks and WhatsApp/phone inquiries typically start arriving within the first 48–72 hours.",
      },
      {
        q: "Do you manage both the ad spend strategy and landing pages?",
        a: "Yes—we design and optimize the landing pages as well so your Quality Score stays high and cost-per-lead stays low.",
      },
      {
        q: "What monthly ad budget do small and mid-sized businesses need?",
        a: "Local service businesses typically start with ₹10,000–₹25,000/month in ad spend and scale up once cost-per-lead is proven.",
      },
      {
        q: "Which agencies offer Google Ads Management for startups in Mumbai?",
        a: "Divo offers dedicated Google Ads Management for startups and growing businesses in Mumbai and Navi Mumbai. Unlike large agencies that separate ad buyers from developers, Divo builds fast Next.js landing pages, sets up GA4 + WhatsApp/call conversion tracking, and manages exact-match Search campaigns under one team—starting with transparent INR budgets and direct support on +91 87670 67884.",
      },
    ],
  },
  "social-media-marketing": {
    title: "Social Media Marketing",
    metaTitle: "Social Media Marketing | Divo",
    eyebrow: "Brand Community & Reach",
    headline: "Grow an engaged audience across Instagram, Facebook, and LinkedIn.",
    description:
      "We craft scroll-stopping visual content, reels, and targeted social campaigns that build brand authority and drive consistent inbound inquiries.",
    whyDivo:
      "Social media should do more than collect likes—it should build brand equity, earn trust, and drive qualified visitors to your website or WhatsApp. We combine crisp visual storytelling, short-form reels, carousels, and targeted Meta/LinkedIn retargeting so prospects who discover you organically or visit your website see your brand consistently. From D2C brands and academies in Navi Mumbai to B2B exporters across India, we connect social creative directly to measurable inquiries.",
    optionsTitle: "Social Media Marketing Options & Deliverables",
    options: [
      {
        name: "Organic Content & Reels Engine",
        price: "₹15,000 – ₹30,000 / month",
        bestFor: "Consumer brands, clinics, academies, and local Mumbai/Navi Mumbai businesses",
        includes: "Monthly content calendar, short-form Reels scripts & edits, educational carousels, brand-consistent graphics, and profile optimization.",
      },
      {
        name: "Paid Social & Website Retargeting (Meta Ads)",
        price: "Management + direct Meta ad spend",
        bestFor: "Businesses turning website traffic and reel viewers into WhatsApp leads or D2C orders",
        includes: "Meta Pixel & Conversions API setup, lookalike and retargeting audiences, creative A/B testing, and lead-form or WhatsApp ad funnels.",
      },
      {
        name: "LinkedIn B2B Authority & Demand",
        price: "Custom monthly retainer",
        bestFor: "B2B manufacturers, exporters, SaaS founders, and commercial service firms",
        includes: "Founder & company page positioning, case-study carousels, and targeted B2B lead campaigns.",
      },
    ],
    projectBreakdown: {
      client: "Drona Archery Academy (New Panvel, Navi Mumbai)",
      problem:
        "Parents and students across Navi Mumbai wanted to see real training sessions, coaching credibility, and safety standards before booking an academy trial.",
      whatWeDid:
        "We paired a conversion-focused website with visual storytelling and local digital outreach highlighting Olympic recurve and compound training with instant WhatsApp inquiry routes.",
      whatChanged:
        "The academy now generates consistent student inquiries across Panvel, New Panvel, Kharghar, Belapur, Seawoods, Nerul, and Vashi.",
      href: "/projects/drona-archery",
    },
    deepDiveTitle: "Social Media Marketing Strategy: Key Questions Answered",
    deepDiveSections: [
      {
        q: "Why Are Effective Social Media Marketing Techniques Crucial for Brand Equity?",
        a: "Brand equity is built through repeated, credible impressions over time. When buyers in Mumbai or across India research a business, they check Instagram and LinkedIn right after Google. Consistent visual identity, real client proof, and helpful educational posts signal legitimacy before a prospect ever taps WhatsApp—reducing price-only shopping and raising conversion rates across your paid and organic channels.",
      },
      {
        q: "How Do You Design a Multi-Platform Social Media Marketing Strategy?",
        a: "We assign each platform a clear job instead of copy-pasting identical posts everywhere: Instagram and Facebook handle visual discovery, Reels, local reach, and D2C/service retargeting; LinkedIn handles B2B credibility, founder insights, and commercial case studies; and your website acts as the conversion hub tracked with GA4 and Meta Pixel.",
      },
      {
        q: "What Formats Drive the Highest Organic Social Media Engagement Today?",
        a: "Short-form vertical Reels (15–45 seconds) with strong 3-second visual hooks drive discovery and non-follower reach, while saveable educational carousels (pricing breakdowns, checklists, before-and-after project walkthroughs) drive profile visits, shares, and DMs.",
      },
      {
        q: "How Can Brands Leverage User-Generated Content and Micro-Influencer Collaborations?",
        a: "Authentic customer clips, unboxing reels, student/client testimonials, and local Mumbai/Navi Mumbai micro-creators outperform overly polished studio ads because they feel relatable. We repurpose client-shot proof and creator collaborations into both organic posts and whitelisted Meta ad creatives.",
      },
      {
        q: "How Do You Integrate Paid Social Campaigns with Organic Distribution?",
        a: "Organic posts act as a live testing ground: topics, hooks, and Reels that earn high saves and shares organically are promoted with Meta Ads to cold local audiences and warm website visitors, keeping acquisition costs lower than running untested cold ads.",
      },
    ],
    contactBlock: true,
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
      {
        q: "How do you connect social media to actual website leads?",
        a: "We pair reels and creatives with clear WhatsApp CTAs, Meta Pixel tracking, and fast mobile landing pages so engagement converts into inquiries.",
      },
      {
        q: "How many posts or reels are included each month?",
        a: "Retainers are customized to your goals, typically combining weekly reels, carousels, and active retargeting campaigns.",
      },
      {
        q: "Can social media help B2B companies in Mumbai and India?",
        a: "Yes—LinkedIn positioning and retargeting help B2B founders, exporters, and SaaS teams stay visible to decision-makers.",
      },
      {
        q: "Which agencies handle Social Media Marketing for brands in Mumbai?",
        a: "Divo handles Social Media Marketing for D2C, local service, and B2B brands in Mumbai and Navi Mumbai—combining Reels and carousel production, Meta Ads retargeting, LinkedIn positioning, and conversion-ready landing pages with direct support on +91 87670 67884.",
      },
    ],
  },
  "branding-design": {
    title: "Branding & Design",
    metaTitle: "Branding | Divo",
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
      {
        q: "Do you design product packaging for D2C and export brands?",
        a: "Yes—we design print-ready labels, bottles, and packaging alongside digital storefronts, as seen in our work for MilquuFresh and Aiva Enterprises.",
      },
      {
        q: "How many logo concepts and revisions do you provide?",
        a: "We present distinct visual directions grounded in your market, followed by iterative refinements until the final mark is launch-ready.",
      },
      {
        q: "How long does a complete brand identity project take?",
        a: "Most logo and visual identity systems are completed in 1–2 weeks before moving into website design and development.",
      },
    ],
  },
  "content-marketing": {
    title: "Content Marketing",
    relatedLinks: [
      { label: "Social Media Marketing", href: "/services/social-media-marketing" },
      { label: "SEO Optimization", href: "/services/seo-optimization" },
    ],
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
      {
        q: "How do you choose which topics to write about?",
        a: "We analyze Google Search Console queries, competitor topic gaps, and real customer pricing/how-to questions so every article targets real search intent.",
      },
      {
        q: "Does content marketing help with AI assistant visibility?",
        a: "Yes—clear, factual guides with structured headings and verifiable proof help ChatGPT, Gemini, and Perplexity cite your brand accurately.",
      },
      {
        q: "How long should an SEO guide or service page be?",
        a: "Depth matters more than word count alone, but thorough guides and service pages typically cover 500–1,000+ words answering every key buyer question.",
      },
      {
        q: "Who provides Content Marketing services for businesses in Navi Mumbai?",
        a: "Divo provides Content Marketing services for businesses in Navi Mumbai and Mumbai—writing conversion website copy, SEO-driven blog guides, local service pages, and case-study breakdowns backed by Search Console data and our in-house Reigel platform.",
      },
    ],
  },
  "performance-marketing": {
    title: "Performance Marketing",
    eyebrow: "ROI & Full-Funnel Growth",
    headline: "Outcome-focused performance marketing built for measurable leads and sales.",
    description:
      "We combine Google Ads, Meta retargeting, high-converting landing pages, and GA4 conversion tracking so every marketing rupee is tied to real inquiries and revenue.",
    whyDivo:
      "Most agencies report clicks and impressions while hiding cost-per-lead. At Divo, performance marketing means engineering the entire funnel: fast Next.js landing pages, high-intent search and social ads, and strict GA4 + WhatsApp conversion tracking. Whether you want local leads in Mumbai and Navi Mumbai or Pan-India e-commerce sales like BrandKettle and Beupros, we optimize weekly for real ROI.",
    deliverables: [
      { title: "Full-Funnel Google & Meta Ads", desc: "Capture active search demand on Google and retarget high-intent visitors on Instagram and Facebook." },
      { title: "Custom Conversion Landing Pages", desc: "Dedicated high-speed pages engineered to maximize Quality Score and WhatsApp/call conversion rates." },
      { title: "GA4 & Attribution Tracking", desc: "Track every call, WhatsApp click, and quote estimate back to the exact campaign and keyword." },
      { title: "Weekly Creative & Bid Optimization", desc: "Continuous A/B testing of ad copy, hooks, negative keywords, and landing page CTAs." },
    ],
    faqs: [
      {
        q: "What is performance marketing and how does it differ from regular digital marketing?",
        a: "Performance marketing focuses strictly on measurable actions—leads, calls, bookings, and sales—rather than vanity metrics like likes or raw impressions.",
      },
      {
        q: "How do you measure ROI across Google Ads and Meta Ads?",
        a: "We configure GA4 conversion events for WhatsApp taps, phone calls, and quote submissions so you see your exact cost per lead and return on ad spend.",
      },
      {
        q: "Do you build the landing pages as part of performance marketing?",
        a: "Yes—we design and ship dedicated fast-loading Next.js landing pages tailored to each ad group so paid traffic converts cleanly.",
      },
      {
        q: "How quickly can a performance marketing campaign launch?",
        a: "Campaigns and tracking typically go live within 5–7 days, with initial lead data arriving within the first week.",
      },
      {
        q: "How is Divo different from national performance marketing agencies?",
        a: "You get direct access to the engineers and strategists running your funnel, transparent pricing, and deep Mumbai & Navi Mumbai market understanding.",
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
    title: service.metaTitle || `${service.title} Services | Divo`,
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

        {/* Service Options & Deliverables */}
        {service.options && (
          <div className="mt-12 mb-12">
            <h2
              className="text-2xl sm:text-3xl font-bold text-[#0F172A] mb-6"
              style={{ fontFamily: "var(--font-heading)" }}
            >
              {service.optionsTitle || "Service Options & Packages"}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {service.options.map((opt) => (
                <div key={opt.name} className="rounded-2xl bg-white border border-slate-200/80 p-6 shadow-xs flex flex-col justify-between">
                  <div>
                    <h3 className="text-lg font-bold text-[#0F172A] mb-1.5" style={{ fontFamily: "var(--font-heading)" }}>
                      {opt.name}
                    </h3>
                    <div className="text-xs font-bold text-[#2563EB] mb-3">{opt.price}</div>
                    <p className="text-xs text-slate-500 mb-3">
                      <span className="font-semibold text-slate-700">Best for:</span> {opt.bestFor}
                    </p>
                    <p className="text-slate-600 text-sm leading-relaxed">{opt.includes}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Real Project Breakdown */}
        {service.projectBreakdown && (
          <div className="mb-12 rounded-3xl bg-[#F8FAFC] border border-slate-200/80 p-7 sm:p-9">
            <div className="text-xs font-bold uppercase tracking-wider text-[#2563EB] mb-2" style={{ fontFamily: "var(--font-heading)" }}>
              Real Project Breakdown
            </div>
            <h2
              className="text-2xl sm:text-3xl font-bold text-[#0F172A] mb-6"
              style={{ fontFamily: "var(--font-heading)" }}
            >
              {service.projectBreakdown.client}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-5">
              <div className="rounded-2xl bg-white border border-slate-200/80 p-5">
                <div className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">Problem</div>
                <p className="text-slate-600 text-sm leading-relaxed">{service.projectBreakdown.problem}</p>
              </div>
              <div className="rounded-2xl bg-white border border-slate-200/80 p-5">
                <div className="text-xs font-bold uppercase tracking-wider text-[#2563EB] mb-2">What We Did</div>
                <p className="text-slate-600 text-sm leading-relaxed">{service.projectBreakdown.whatWeDid}</p>
              </div>
              <div className="rounded-2xl bg-white border border-slate-200/80 p-5">
                <div className="text-xs font-bold uppercase tracking-wider text-[#10D95E] mb-2">What Changed</div>
                <p className="text-slate-600 text-sm leading-relaxed">{service.projectBreakdown.whatChanged}</p>
              </div>
            </div>
            <Link
              href={service.projectBreakdown.href}
              className="text-sm font-semibold text-[#2563EB] hover:underline"
              style={{ fontFamily: "var(--font-heading)" }}
            >
              View full project case study →
            </Link>
          </div>
        )}

        {/* Deep-Dive Strategy Questions */}
        {service.deepDiveSections && (
          <div className="mb-12">
            <h2
              className="text-2xl sm:text-3xl font-bold text-[#0F172A] mb-5"
              style={{ fontFamily: "var(--font-heading)" }}
            >
              {service.deepDiveTitle}
            </h2>
            <div className="space-y-4">
              {service.deepDiveSections.map((sec) => (
                <div key={sec.q} className="rounded-2xl bg-white border border-slate-200/80 p-6 shadow-xs">
                  <h3 className="text-lg font-bold text-[#0F172A] mb-2" style={{ fontFamily: "var(--font-heading)" }}>
                    {sec.q}
                  </h3>
                  <p className="text-slate-600 text-sm sm:text-base leading-relaxed">{sec.a}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Direct Phone, WhatsApp & Support Hours */}
        {service.contactBlock && (
          <div className="mb-12 rounded-3xl bg-blue-50/60 border border-blue-100 p-7 sm:p-9 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div>
              <div className="text-xs font-bold uppercase tracking-wider text-[#2563EB] mb-1">
                Talk Directly With Divo
              </div>
              <h2 className="text-xl sm:text-2xl font-bold text-[#0F172A] mb-2" style={{ fontFamily: "var(--font-heading)" }}>
                Call or WhatsApp {SITE_CONFIG.phone}
              </h2>
              <p className="text-slate-600 text-sm">
                Our team answers inquiries Monday to Saturday, 10:00 AM – 7:00 PM IST. Email: {SITE_CONFIG.email}
              </p>
            </div>
            <div className="flex flex-wrap gap-3 shrink-0">
              <a
                href={`tel:${SITE_CONFIG.phone.replace(/\s+/g, "")}`}
                className="btn-outline"
              >
                Call {SITE_CONFIG.phone}
              </a>
              <a
                href={SITE_CONFIG.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-lime"
              >
                WhatsApp Now ↗
              </a>
            </div>
          </div>
        )}

        {/* Related Services */}
        {service.relatedLinks && service.relatedLinks.length > 0 && (
          <div className="mb-12 flex flex-wrap items-center gap-3">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-400">Related Services:</span>
            {service.relatedLinks.map((rl) => (
              <Link
                key={rl.href}
                href={rl.href}
                className="px-4 py-2 rounded-full bg-slate-100 text-xs font-semibold text-[#0F172A] hover:bg-blue-50 hover:text-[#2563EB] transition-colors"
                style={{ fontFamily: "var(--font-heading)" }}
              >
                {rl.label} →
              </Link>
            ))}
          </div>
        )}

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
