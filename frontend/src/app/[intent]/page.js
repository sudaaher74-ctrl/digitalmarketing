import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import QuoteEstimator from "@/components/ui/QuoteEstimator";
import { NAVI_MUMBAI_INTENT_PAGES } from "@/lib/naviMumbaiPages";
import { NAVI_MUMBAI_LOCATIONS } from "@/lib/locations";
import { SITE_CONFIG, TESTIMONIALS } from "@/lib/constants";

export const dynamicParams = false;

export function generateStaticParams() {
  return NAVI_MUMBAI_INTENT_PAGES.map((p) => ({ intent: p.slug }));
}

export async function generateMetadata({ params }) {
  const { intent } = await params;
  const page = NAVI_MUMBAI_INTENT_PAGES.find((p) => p.slug === intent);
  if (!page) return { title: "Not Found" };

  return {
    title: page.metaTitle,
    description: page.metaDescription,
    alternates: { canonical: `/${intent}` },
    openGraph: {
      title: page.metaTitle,
      description: page.metaDescription,
      url: `/${intent}`,
      images: [
        {
          url: page.proofProject.image,
          width: 1040,
          height: 650,
          alt: page.proofProject.title,
        },
      ],
    },
  };
}

export default async function NaviMumbaiIntentPage({ params }) {
  const { intent } = await params;
  const page = NAVI_MUMBAI_INTENT_PAGES.find((p) => p.slug === intent);
  if (!page) notFound();

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        name: page.keyword,
        provider: {
          "@type": "ProfessionalService",
          name: "Divo",
          url: SITE_CONFIG.url,
          telephone: "+91-87670-67884",
        },
        areaServed: {
          "@type": "City",
          name: "Navi Mumbai",
        },
        description: page.metaDescription,
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: SITE_CONFIG.url },
          { "@type": "ListItem", position: 2, name: page.keyword, item: `${SITE_CONFIG.url}/${intent}` },
        ],
      },
      {
        "@type": "FAQPage",
        mainEntity: page.faqs.map((f) => ({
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
        <div
          className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-slate-500 mb-6"
          style={{ fontFamily: "var(--font-heading)" }}
        >
          <Link href="/" className="hover:text-[#2563EB]">Home</Link>
          <span>/</span>
          <Link href="/locations/navi-mumbai" className="hover:text-[#2563EB]">Navi Mumbai</Link>
          <span>/</span>
          <span className="text-[#2563EB]">{page.keyword}</span>
        </div>

        {/* Hero Block */}
        <div className="rounded-3xl bg-[#F8FAFC] border border-slate-200/80 p-7 sm:p-12 mb-12">
          <span
            className="inline-block uppercase px-3 py-1 rounded-full bg-blue-50 text-[#2563EB] text-[11px] font-semibold tracking-wider mb-4"
            style={{ fontFamily: "var(--font-heading)" }}
          >
            {page.eyebrow}
          </span>
          <h1
            className="text-[#0F172A] font-bold mb-4"
            style={{
              fontFamily: "var(--font-heading)",
              fontSize: "clamp(30px, 4.8vw, 54px)",
              lineHeight: 1.06,
              letterSpacing: "-0.03em",
            }}
          >
            {page.h1}
          </h1>
          <p className="text-slate-600 text-base sm:text-lg leading-relaxed max-w-3xl mb-8">
            {page.intro}
          </p>
          <div className="flex flex-wrap gap-3">
            <a
              href={SITE_CONFIG.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-lime"
            >
              Get Free Consultation ↗
            </a>
            <Link href={`/projects/${page.proofProject.slug}`} className="btn-outline">
              See {page.proofProject.title} Case Study
            </Link>
          </div>
        </div>

        {/* Why Divo */}
        <div className="mb-12">
          <h2
            className="text-2xl sm:text-3xl font-bold text-[#0F172A] mb-3"
            style={{ fontFamily: "var(--font-heading)" }}
          >
            {page.whySectionTitle}
          </h2>
          <p className="text-slate-600 text-base leading-relaxed max-w-4xl">
            {page.whyCopy}
          </p>
        </div>

        {/* Deliverables */}
        <h2
          className="text-2xl sm:text-3xl font-bold text-[#0F172A] mb-6"
          style={{ fontFamily: "var(--font-heading)" }}
        >
          What&apos;s Included
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-14">
          {page.deliverables.map((d) => (
            <div key={d.title} className="rounded-2xl bg-white border border-slate-200/80 p-6 shadow-xs">
              <div className="w-7 h-7 rounded-full bg-[#10D95E] text-white grid place-items-center text-xs font-bold mb-4">
                ✓
              </div>
              <h3 className="text-lg font-bold text-[#0F172A] mb-1.5" style={{ fontFamily: "var(--font-heading)" }}>
                {d.title}
              </h3>
              <p className="text-slate-600 text-sm leading-relaxed">{d.desc}</p>
            </div>
          ))}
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
                  <span className="text-[11px] text-slate-400 font-medium">{page.proofProject.domain}</span>
                  <span className="w-6" />
                </div>
                <div className="relative aspect-[16/10] w-full">
                  <Image
                    src={page.proofProject.image}
                    alt={`${page.proofProject.title} built by Divo`}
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
                {page.proofProject.badge || "Featured Project"}
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#0F172A] mb-3" style={{ fontFamily: "var(--font-heading)" }}>
                {page.proofProject.headline}
              </h2>
              <p className="text-slate-600 text-sm sm:text-[15px] leading-relaxed mb-6">
                {page.proofProject.summary}
              </p>
              <Link
                href={`/projects/${page.proofProject.slug}`}
                className="text-sm font-semibold text-[#2563EB] hover:underline"
                style={{ fontFamily: "var(--font-heading)" }}
              >
                Read Full Case Study →
              </Link>
            </div>
          </div>
        </div>

        <QuoteEstimator />

        {/* How It Works in Navi Mumbai */}
        {page.howItWorksSteps && (
          <div className="mb-14">
            <h2
              className="text-2xl sm:text-3xl font-bold text-[#0F172A] mb-3"
              style={{ fontFamily: "var(--font-heading)" }}
            >
              {page.howItWorksTitle || "How it works in Navi Mumbai"}
            </h2>
            {page.howItWorksIntro && (
              <p className="text-slate-600 text-base leading-relaxed mb-6 max-w-3xl">
                {page.howItWorksIntro}
              </p>
            )}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {page.howItWorksSteps.map((s) => (
                <div key={s.step} className="rounded-2xl bg-[#F8FAFC] border border-slate-200/80 p-6">
                  <div className="text-xs font-bold text-[#2563EB] mb-2" style={{ fontFamily: "var(--font-heading)" }}>
                    STEP {s.step}
                  </div>
                  <h3 className="text-lg font-bold text-[#0F172A] mb-2" style={{ fontFamily: "var(--font-heading)" }}>
                    {s.title}
                  </h3>
                  <p className="text-slate-600 text-sm leading-relaxed">{s.desc}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Real Project Breakdown: Problem / What We Did / What Changed */}
        {page.projectBreakdown && (
          <div className="mb-14 rounded-3xl bg-[#F8FAFC] border border-slate-200/80 p-7 sm:p-9">
            <div className="text-xs font-bold uppercase tracking-wider text-[#2563EB] mb-2" style={{ fontFamily: "var(--font-heading)" }}>
              Real Project Breakdown
            </div>
            <h2
              className="text-2xl sm:text-3xl font-bold text-[#0F172A] mb-6"
              style={{ fontFamily: "var(--font-heading)" }}
            >
              {page.projectBreakdown.client}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-5">
              <div className="rounded-2xl bg-white border border-slate-200/80 p-5">
                <div className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">Problem</div>
                <p className="text-slate-600 text-sm leading-relaxed">{page.projectBreakdown.problem}</p>
              </div>
              <div className="rounded-2xl bg-white border border-slate-200/80 p-5">
                <div className="text-xs font-bold uppercase tracking-wider text-[#2563EB] mb-2">What We Did</div>
                <p className="text-slate-600 text-sm leading-relaxed">{page.projectBreakdown.whatWeDid}</p>
              </div>
              <div className="rounded-2xl bg-white border border-slate-200/80 p-5">
                <div className="text-xs font-bold uppercase tracking-wider text-[#10D95E] mb-2">What Changed</div>
                <p className="text-slate-600 text-sm leading-relaxed">{page.projectBreakdown.whatChanged}</p>
              </div>
            </div>
            <Link
              href={page.projectBreakdown.href}
              className="text-sm font-semibold text-[#2563EB] hover:underline"
              style={{ fontFamily: "var(--font-heading)" }}
            >
              View full project case study →
            </Link>
          </div>
        )}

        {/* Real Customer Reviews */}
        {page.showReviews && (
          <div className="mb-14">
            <h2
              className="text-2xl sm:text-3xl font-bold text-[#0F172A] mb-6"
              style={{ fontFamily: "var(--font-heading)" }}
            >
              What Clients Say About Working With Divo
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {TESTIMONIALS.map((t) => (
                <div key={t.name} className="rounded-2xl bg-white border border-slate-200/80 p-6 shadow-xs flex flex-col justify-between">
                  <p className="text-slate-600 text-sm leading-relaxed mb-4">
                    &ldquo;{t.quote}&rdquo;
                  </p>
                  <div>
                    <div className="font-bold text-sm text-[#0F172A]">{t.name}</div>
                    <div className="text-xs text-slate-500">
                      {t.role}, {t.company}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Related Core Service Links */}
        {page.relatedServices && page.relatedServices.length > 0 && (
          <div className="mb-14 rounded-2xl bg-blue-50/60 border border-blue-100 p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <div className="text-xs font-bold uppercase tracking-wider text-[#2563EB] mb-1">
                Explore Our Core Service Pages
              </div>
              <p className="text-sm text-slate-600">
                See detailed deliverables, pricing options, and project examples.
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              {page.relatedServices.map((rs) => (
                <Link
                  key={rs.href}
                  href={rs.href}
                  className="px-4 py-2 rounded-full bg-white border border-slate-200 text-xs font-semibold text-[#0F172A] hover:border-[#2563EB] hover:text-[#2563EB] transition-colors"
                  style={{ fontFamily: "var(--font-heading)" }}
                >
                  {rs.label} →
                </Link>
              ))}
            </div>
          </div>
        )}

        {/* FAQs */}
        <div className="mb-14">
          <h2
            className="text-2xl sm:text-3xl font-bold text-[#0F172A] mb-5"
            style={{ fontFamily: "var(--font-heading)" }}
          >
            Frequently Asked Questions
          </h2>
          <div className="space-y-3">
            {page.faqs.map((f) => (
              <div key={f.q} className="rounded-2xl bg-[#F8FAFC] border border-slate-200/80 p-6">
                <h3 className="text-base font-bold text-[#0F172A] mb-1.5" style={{ fontFamily: "var(--font-heading)" }}>
                  {f.q}
                </h3>
                <p className="text-slate-600 text-sm leading-relaxed">{f.a}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Internal Links: Other Navi Mumbai Services & Nodes */}
        <div className="pt-10 border-t border-slate-200/80 space-y-8">
          <div>
            <div className="text-xs uppercase tracking-wider font-semibold text-slate-400 mb-3" style={{ fontFamily: "var(--font-heading)" }}>
              Navi Mumbai Core Services
            </div>
            <div className="flex flex-wrap gap-2">
              {NAVI_MUMBAI_INTENT_PAGES.map((item) => (
                <Link
                  key={item.slug}
                  href={`/${item.slug}`}
                  className={`px-4 py-2 rounded-full text-xs font-semibold transition-colors ${
                    item.slug === intent
                      ? "bg-[#2563EB] text-white"
                      : "bg-slate-100 text-slate-700 hover:bg-slate-200"
                  }`}
                  style={{ fontFamily: "var(--font-heading)" }}
                >
                  {item.keyword}
                </Link>
              ))}
            </div>
          </div>

          <div>
            <div className="text-xs uppercase tracking-wider font-semibold text-slate-400 mb-3" style={{ fontFamily: "var(--font-heading)" }}>
              Locations We Serve
            </div>
            <div className="flex flex-wrap gap-2">
              {NAVI_MUMBAI_LOCATIONS.map((loc) => (
                <Link
                  key={loc.slug}
                  href={`/locations/${loc.slug}`}
                  className="px-4 py-2 rounded-full text-xs font-semibold bg-slate-100 text-slate-700 hover:bg-slate-200 transition-colors"
                  style={{ fontFamily: "var(--font-heading)" }}
                >
                  {loc.area}
                </Link>
              ))}
              <Link
                href="/locations/mumbai"
                className="px-4 py-2 rounded-full text-xs font-semibold bg-slate-100 text-slate-700 hover:bg-slate-200 transition-colors"
                style={{ fontFamily: "var(--font-heading)" }}
              >
                Mumbai
              </Link>
              <Link
                href="/locations/indore"
                className="px-4 py-2 rounded-full text-xs font-semibold bg-slate-100 text-slate-700 hover:bg-slate-200 transition-colors"
                style={{ fontFamily: "var(--font-heading)" }}
              >
                Indore
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
