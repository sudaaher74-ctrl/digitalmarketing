import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import QuoteEstimator from "@/components/ui/QuoteEstimator";
import { NAVI_MUMBAI_LOCATIONS, MUMBAI_LOCATIONS, PAN_INDIA_LOCATIONS, ALL_LOCATIONS } from "@/lib/locations";
import { SITE_CONFIG } from "@/lib/constants";

export function generateStaticParams() {
  return ALL_LOCATIONS.map((loc) => ({ slug: loc.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const loc = ALL_LOCATIONS.find((l) => l.slug === slug);
  if (!loc) return { title: "Not Found" };

  const isBrandKettle = loc.proofType === "brandkettle";
  const ogImg = isBrandKettle ? "/projects/brand-kettle.png" : "/projects/milquu-fresh.png";
  const ogAlt = isBrandKettle
    ? "BrandKettle — Ranked in Indore, Madhya Pradesh & Pan-India by Divo"
    : "MilquuFresh — Ranked in Navi Mumbai in 4 months by Divo";

  return {
    title: `${loc.tagline} | Divo`,
    description: loc.metaDescription || loc.intro,
    alternates: { canonical: `/locations/${slug}` },
    openGraph: {
      title: `${loc.tagline} | Divo`,
      description: loc.intro,
      url: `/locations/${slug}`,
      images: [
        {
          url: ogImg,
          width: 1040,
          height: 650,
          alt: ogAlt,
        },
      ],
    },
  };
}

const SERVICES_LIST = [
  { title: "Website Development", slug: "web-development", desc: "Fast, mobile-first Next.js websites built to convert local visitors." },
  { title: "Local SEO Optimization", slug: "seo-optimization", desc: "Technical & local SEO to rank your business on page 1 in Navi Mumbai." },
  { title: "Google Ads Management", slug: "google-ads", desc: "Targeted search campaigns that turn local clicks into WhatsApp leads." },
  { title: "Social Media & Branding", slug: "social-media-marketing", desc: "Scroll-stopping creative and identity that builds instant trust." },
];

export default async function LocationPage({ params }) {
  const { slug } = await params;
  const loc = ALL_LOCATIONS.find((l) => l.slug === slug);
  if (!loc) notFound();

  const isBrandKettle = loc.proofType === "brandkettle";

  const faqs = [
    {
      q: `How fast can SEO rank my business in ${loc.area}?`,
      a: isBrandKettle
        ? `Our technical SEO and Next.js SSR architecture helped BrandKettle rank in Indore, Madhya Pradesh and scale across Pan-India—while MilquuFresh ranked in Navi Mumbai within 4 months.`
        : `While SEO is an ongoing channel, our focused local SEO framework ranked MilquuFresh across Navi Mumbai within 4 months. Most ${loc.area} businesses start seeing measurable ranking and inquiry growth in 3–4 months.`,
    },
    {
      q: `Do you build both the website and handle SEO for ${loc.area} businesses?`,
      a: `Yes. Unlike agencies that separate design from marketing, Divo builds fast, SEO-ready websites from day one and pairs them with technical SEO, content, and Google Ads.`,
    },
    {
      q: `What types of businesses in ${loc.area} do you work with?`,
      a: `We work with ${loc.industries}—customizing every website and marketing funnel to your exact audience and margins.`,
    },
  ];

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        name: loc.tagline,
        provider: {
          "@type": "ProfessionalService",
          name: "Divo",
          url: SITE_CONFIG.url,
          telephone: "+91-87670-67884",
        },
        areaServed: {
          "@type": "Place",
          name: loc.fullArea,
        },
        description: loc.intro,
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: SITE_CONFIG.url },
          { "@type": "ListItem", position: 2, name: "Navi Mumbai", item: `${SITE_CONFIG.url}/locations/navi-mumbai` },
          ...(slug !== "navi-mumbai"
            ? [{ "@type": "ListItem", position: 3, name: loc.area, item: `${SITE_CONFIG.url}/locations/${slug}` }]
            : []),
        ],
      },
      {
        "@type": "FAQPage",
        mainEntity: faqs.map((f) => ({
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

      <div className="container max-w-[1140px]">
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-slate-500 mb-6" style={{ fontFamily: "var(--font-heading)" }}>
          <Link href="/" className="hover:text-[#2563EB]">Home</Link>
          <span>/</span>
          <Link href={isBrandKettle ? "/locations/pan-india" : "/locations/navi-mumbai"} className="hover:text-[#2563EB]">
            {isBrandKettle ? "Pan-India" : "Navi Mumbai"}
          </Link>
          {slug !== "navi-mumbai" && slug !== "pan-india" && (
            <>
              <span>/</span>
              <span className="text-[#2563EB]">{loc.area}</span>
            </>
          )}
        </div>

        {/* Hero Block */}
        <div className="rounded-3xl bg-[#F8FAFC] border border-slate-200/80 p-7 sm:p-12 mb-12">
          <span
            className="inline-block uppercase px-3 py-1 rounded-full bg-blue-50 text-[#2563EB] text-[11px] font-semibold tracking-wider mb-4"
            style={{ fontFamily: "var(--font-heading)" }}
          >
            {loc.fullArea} • Web &amp; SEO Agency
          </span>
          <h1
            className="text-[#0F172A] font-bold mb-4"
            style={{
              fontFamily: "var(--font-heading)",
              fontSize: "clamp(30px, 4.6vw, 52px)",
              lineHeight: 1.07,
              letterSpacing: "-0.03em",
            }}
          >
            {loc.tagline}
          </h1>
          <p className="text-slate-600 text-base sm:text-lg leading-relaxed max-w-3xl mb-4">
            {loc.intro}
          </p>
          <p className="text-slate-500 text-sm sm:text-base leading-relaxed max-w-3xl mb-8">
            {loc.localHighlight}
          </p>

          <div className="flex flex-wrap gap-3">
            <a
              href={SITE_CONFIG.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-lime"
            >
              Get Free {loc.area} SEO Audit ↗
            </a>
            <Link
              href={isBrandKettle ? "/projects/brand-kettle" : "/projects/milquu-fresh"}
              className="btn-outline"
            >
              {isBrandKettle ? "See BrandKettle Case Study" : "See MilquuFresh Case Study"}
            </Link>
          </div>
        </div>

        {/* Proof Spotlight */}
        <div className="rounded-3xl bg-white border border-slate-200/80 overflow-hidden shadow-xs mb-14">
          <div className="grid lg:grid-cols-12 items-center">
            <div className="lg:col-span-6 bg-[#F5F7FA] p-5 sm:p-8">
              <div className="rounded-2xl overflow-hidden bg-white border border-slate-200 shadow-md">
                <div className="flex items-center justify-between px-4 py-2 bg-slate-50 border-b border-slate-200">
                  <div className="flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-slate-300" />
                    <span className="w-2 h-2 rounded-full bg-slate-300" />
                    <span className="w-2 h-2 rounded-full bg-slate-300" />
                  </div>
                  <span className="text-[11px] text-slate-400 font-medium">
                    {isBrandKettle ? "brandkettle.co.in" : "milquufresh.in"}
                  </span>
                  <span className="w-6" />
                </div>
                <div className="relative aspect-[16/10] w-full">
                  <Image
                    src={isBrandKettle ? "/projects/brand-kettle.png" : "/projects/milquu-fresh.png"}
                    alt={
                      isBrandKettle
                        ? "BrandKettle platform ranked in Indore, Madhya Pradesh and operating Pan-India"
                        : "MilquuFresh website ranked in Navi Mumbai in 4 months by Divo"
                    }
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover object-top"
                  />
                </div>
              </div>
            </div>

            <div className="lg:col-span-6 p-7 sm:p-10">
              <span
                className="inline-block uppercase px-3 py-1 rounded-full bg-emerald-50 text-[#10D95E] text-[11px] font-bold tracking-wider mb-3"
                style={{ fontFamily: "var(--font-heading)" }}
              >
                {isBrandKettle ? "Proven Pan-India & Indore Result" : "Proven Navi Mumbai Result"}
              </span>
              <h2
                className="text-2xl sm:text-3xl font-bold text-[#0F172A] mb-3"
                style={{ fontFamily: "var(--font-heading)" }}
              >
                {isBrandKettle
                  ? "How BrandKettle ranks in Indore, MP & scales Pan-India"
                  : "How we ranked MilquuFresh in Navi Mumbai within 4 months"}
              </h2>
              <p className="text-slate-600 text-sm sm:text-[15px] leading-relaxed mb-6">
                {isBrandKettle
                  ? "We built the BrandKettle Next.js platform with custom CMS and technical SEO—helping them rank in Indore, Madhya Pradesh and serve clients all over India with measurable sales growth."
                  : "We engineered a custom website for MilquuFresh and executed a structured local SEO & technical audit workflow—taking them from zero visibility to ranking across Navi Mumbai in just 4 months."}
              </p>

              <div className="grid grid-cols-3 gap-4 py-4 border-t border-b border-slate-100 mb-6">
                {isBrandKettle ? (
                  <>
                    <div>
                      <div className="text-2xl font-bold text-[#2563EB]" style={{ fontFamily: "var(--font-heading)" }}>
                        Pan-India
                      </div>
                      <div className="text-xs text-slate-500">Reach &amp; Mentions</div>
                    </div>
                    <div>
                      <div className="text-2xl font-bold text-[#0F172A]" style={{ fontFamily: "var(--font-heading)" }}>
                        +150%
                      </div>
                      <div className="text-xs text-slate-500">Online Sales</div>
                    </div>
                    <div>
                      <div className="text-2xl font-bold text-[#0F172A]" style={{ fontFamily: "var(--font-heading)" }}>
                        -40%
                      </div>
                      <div className="text-xs text-slate-500">Bounce Rate</div>
                    </div>
                  </>
                ) : (
                  <>
                    <div>
                      <div className="text-2xl font-bold text-[#2563EB]" style={{ fontFamily: "var(--font-heading)" }}>
                        4 Mo
                      </div>
                      <div className="text-xs text-slate-500">To Rank Locally</div>
                    </div>
                    <div>
                      <div className="text-2xl font-bold text-[#0F172A]" style={{ fontFamily: "var(--font-heading)" }}>
                        +180%
                      </div>
                      <div className="text-xs text-slate-500">Engagement</div>
                    </div>
                    <div>
                      <div className="text-2xl font-bold text-[#0F172A]" style={{ fontFamily: "var(--font-heading)" }}>
                        100%
                      </div>
                      <div className="text-xs text-slate-500">Mobile UX</div>
                    </div>
                  </>
                )}
              </div>

              <div className="flex flex-wrap gap-3">
                <Link
                  href={isBrandKettle ? "/projects/brand-kettle" : "/projects/milquu-fresh"}
                  className="text-sm font-semibold text-[#2563EB] hover:underline"
                  style={{ fontFamily: "var(--font-heading)" }}
                >
                  Read Full Case Study →
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Second Local Proof: Drona Archery Academy Leads Across Navi Mumbai */}
        {!isBrandKettle && (
          <div className="rounded-3xl bg-white border border-slate-200/80 overflow-hidden shadow-xs mb-14">
            <div className="grid lg:grid-cols-12 items-center">
              <div className="lg:col-span-6 p-7 sm:p-10 order-2 lg:order-1">
                <span
                  className="inline-block uppercase px-3 py-1 rounded-full bg-blue-50 text-[#2563EB] text-[11px] font-bold tracking-wider mb-3"
                  style={{ fontFamily: "var(--font-heading)" }}
                >
                  Live Navi Mumbai Lead Generation
                </span>
                <h2
                  className="text-2xl sm:text-3xl font-bold text-[#0F172A] mb-3"
                  style={{ fontFamily: "var(--font-heading)" }}
                >
                  Drona Archery Academy: Generating leads across 7+ Navi Mumbai nodes
                </h2>
                <p className="text-slate-600 text-sm sm:text-[15px] leading-relaxed mb-5">
                  We built the Drona Archery Academy website and executed their local SEO strategy. Today they consistently receive student &amp; parent inquiries from <strong>Panvel, New Panvel, Kharghar, Belapur, Seawoods, Nerul, and Vashi</strong>.
                </p>
                <div className="flex flex-wrap gap-1.5 mb-6">
                  {["Panvel", "New Panvel", "Kharghar", "Belapur", "Seawoods", "Nerul", "Vashi"].map((node) => (
                    <span
                      key={node}
                      className="px-2.5 py-1 rounded-full text-[11px] font-medium bg-slate-100 text-slate-700"
                    >
                      {node}
                    </span>
                  ))}
                </div>
                <Link
                  href="/projects/drona-archery"
                  className="text-sm font-semibold text-[#2563EB] hover:underline"
                  style={{ fontFamily: "var(--font-heading)" }}
                >
                  Read Drona Archery Case Study →
                </Link>
              </div>

              <div className="lg:col-span-6 bg-[#F5F7FA] p-5 sm:p-8 order-1 lg:order-2">
                <div className="rounded-2xl overflow-hidden bg-white border border-slate-200 shadow-md">
                  <div className="flex items-center justify-between px-4 py-2 bg-slate-50 border-b border-slate-200">
                    <div className="flex items-center gap-1.5">
                      <span className="w-2 h-2 rounded-full bg-slate-300" />
                      <span className="w-2 h-2 rounded-full bg-slate-300" />
                      <span className="w-2 h-2 rounded-full bg-slate-300" />
                    </div>
                    <span className="text-[11px] text-slate-400 font-medium">dronaarchery.com</span>
                    <span className="w-6" />
                  </div>
                  <div className="relative aspect-[16/10] w-full">
                    <Image
                      src="/projects/drona-archery.png"
                      alt="Drona Archery Academy website generating leads across Navi Mumbai"
                      fill
                      sizes="(max-width: 1024px) 100vw, 50vw"
                      className="object-cover object-top"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Services for this Area */}
        <h2
          className="text-2xl sm:text-3xl font-bold text-[#0F172A] mb-6"
          style={{ fontFamily: "var(--font-heading)" }}
        >
          Services we offer in {loc.area}
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-14">
          {SERVICES_LIST.map((s) => (
            <Link
              key={s.slug}
              href={`/services/${s.slug}`}
              className="group rounded-2xl bg-[#F8FAFC] border border-slate-200/80 p-6 hover:bg-white hover:border-[#2563EB] hover:shadow-md transition-all"
            >
              <div className="flex items-center justify-between mb-2">
                <h3 className="text-lg font-bold text-[#0F172A] group-hover:text-[#2563EB]" style={{ fontFamily: "var(--font-heading)" }}>
                  {s.title}
                </h3>
                <span className="text-[#2563EB] font-bold">↗</span>
              </div>
              <p className="text-slate-600 text-sm leading-relaxed">{s.desc}</p>
            </Link>
          ))}
        </div>

        {/* Local FAQs */}
        <QuoteEstimator />

        <h2
          className="text-2xl sm:text-3xl font-bold text-[#0F172A] mb-6"
          style={{ fontFamily: "var(--font-heading)" }}
        >
          {loc.area} Digital Marketing FAQs
        </h2>
        <div className="space-y-3 mb-14">
          {faqs.map((f) => (
            <div key={f.q} className="rounded-2xl bg-[#F8FAFC] border border-slate-200/80 p-6">
              <h3 className="text-base sm:text-lg font-bold text-[#0F172A] mb-2" style={{ fontFamily: "var(--font-heading)" }}>
                {f.q}
              </h3>
              <p className="text-slate-600 text-sm sm:text-[15px] leading-relaxed">{f.a}</p>
            </div>
          ))}
        </div>

        {/* Other Areas & Pan-India Links */}
        <div className="pt-10 border-t border-slate-200/80 space-y-8">
          <div>
            <div className="text-xs uppercase tracking-wider font-semibold text-slate-400 mb-3" style={{ fontFamily: "var(--font-heading)" }}>
              Mumbai Areas We Serve
            </div>
            <div className="flex flex-wrap gap-2">
              {MUMBAI_LOCATIONS.map((item) => (
                <Link
                  key={item.slug}
                  href={`/locations/${item.slug}`}
                  className={`px-4 py-2 rounded-full text-xs font-semibold transition-colors ${
                    item.slug === slug
                      ? "bg-[#2563EB] text-white"
                      : "bg-slate-100 text-slate-700 hover:bg-slate-200"
                  }`}
                  style={{ fontFamily: "var(--font-heading)" }}
                >
                  {item.area}
                </Link>
              ))}
            </div>
          </div>

          <div>
            <div className="text-xs uppercase tracking-wider font-semibold text-slate-400 mb-3" style={{ fontFamily: "var(--font-heading)" }}>
              Pan-India &amp; Major Cities
            </div>
            <div className="flex flex-wrap gap-2">
              {PAN_INDIA_LOCATIONS.map((item) => (
                <Link
                  key={item.slug}
                  href={`/locations/${item.slug}`}
                  className={`px-4 py-2 rounded-full text-xs font-semibold transition-colors ${
                    item.slug === slug
                      ? "bg-[#2563EB] text-white"
                      : "bg-slate-100 text-slate-700 hover:bg-slate-200"
                  }`}
                  style={{ fontFamily: "var(--font-heading)" }}
                >
                  {item.area}
                </Link>
              ))}
            </div>
          </div>

          <div>
            <div className="text-xs uppercase tracking-wider font-semibold text-slate-400 mb-3" style={{ fontFamily: "var(--font-heading)" }}>
              Areas We Serve Across Navi Mumbai
            </div>
            <div className="flex flex-wrap gap-2">
              {NAVI_MUMBAI_LOCATIONS.map((item) => (
                <Link
                  key={item.slug}
                  href={`/locations/${item.slug}`}
                  className={`px-4 py-2 rounded-full text-xs font-semibold transition-colors ${
                    item.slug === slug
                      ? "bg-[#2563EB] text-white"
                      : "bg-slate-100 text-slate-700 hover:bg-slate-200"
                  }`}
                  style={{ fontFamily: "var(--font-heading)" }}
                >
                  {item.area}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
