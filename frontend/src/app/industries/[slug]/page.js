import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import QuoteEstimator from "@/components/ui/QuoteEstimator";
import { INDUSTRIES } from "@/lib/industries";
import { SITE_CONFIG } from "@/lib/constants";

export function generateStaticParams() {
  return INDUSTRIES.map((ind) => ({ slug: ind.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const ind = INDUSTRIES.find((i) => i.slug === slug);
  if (!ind) return { title: "Not Found" };

  return {
    title: ind.metaTitle,
    description: ind.metaDescription,
    alternates: { canonical: `/industries/${slug}` },
    openGraph: {
      title: ind.metaTitle,
      description: ind.metaDescription,
      url: `/industries/${slug}`,
      images: [{ url: ind.proof.image, width: 1040, height: 650, alt: ind.proof.title }],
    },
  };
}

export default async function IndustryPage({ params }) {
  const { slug } = await params;
  const ind = INDUSTRIES.find((i) => i.slug === slug);
  if (!ind) notFound();

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        name: ind.name,
        provider: {
          "@type": "ProfessionalService",
          name: "Divo",
          url: SITE_CONFIG.url,
          telephone: "+91-87670-67884",
        },
        areaServed: ["Navi Mumbai", "Mumbai", "India"],
        description: ind.metaDescription,
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: SITE_CONFIG.url },
          { "@type": "ListItem", position: 2, name: ind.name, item: `${SITE_CONFIG.url}/industries/${slug}` },
        ],
      },
      {
        "@type": "FAQPage",
        mainEntity: ind.faqs.map((f) => ({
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
        <div
          className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-slate-500 mb-6"
          style={{ fontFamily: "var(--font-heading)" }}
        >
          <Link href="/" className="hover:text-[#2563EB]">Home</Link>
          <span>/</span>
          <span className="text-[#2563EB]">{ind.name}</span>
        </div>

        <div className="rounded-3xl bg-[#F8FAFC] border border-slate-200/80 p-7 sm:p-12 mb-12">
          <span
            className="inline-block uppercase px-3 py-1 rounded-full bg-blue-50 text-[#2563EB] text-[11px] font-semibold tracking-wider mb-4"
            style={{ fontFamily: "var(--font-heading)" }}
          >
            {ind.eyebrow}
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
            {ind.h1}
          </h1>
          <p className="text-slate-600 text-base sm:text-lg leading-relaxed max-w-3xl mb-8">
            {ind.intro}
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
            <Link href={`/projects/${ind.proof.slug}`} className="btn-outline">
              See {ind.proof.title} Case Study
            </Link>
          </div>
        </div>

        <div className="mb-12">
          <h2 className="text-2xl sm:text-3xl font-bold text-[#0F172A] mb-3" style={{ fontFamily: "var(--font-heading)" }}>
            Built for {ind.name}
          </h2>
          <p className="text-slate-600 text-base leading-relaxed max-w-4xl">
            {ind.whyCopy}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-14">
          {ind.deliverables.map((d) => (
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

        {/* Proof Card */}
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
                  <span className="text-[11px] text-slate-400 font-medium">{ind.proof.domain}</span>
                  <span className="w-6" />
                </div>
                <div className="relative aspect-[16/10] w-full">
                  <Image
                    src={ind.proof.image}
                    alt={`${ind.proof.title} by Divo`}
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
                Industry Case Study
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#0F172A] mb-3" style={{ fontFamily: "var(--font-heading)" }}>
                {ind.proof.headline}
              </h2>
              <p className="text-slate-600 text-sm sm:text-[15px] leading-relaxed mb-6">
                {ind.proof.summary}
              </p>
              <Link
                href={`/projects/${ind.proof.slug}`}
                className="text-sm font-semibold text-[#2563EB] hover:underline"
                style={{ fontFamily: "var(--font-heading)" }}
              >
                Read Full Case Study →
              </Link>
            </div>
          </div>
        </div>

        <QuoteEstimator />

        {ind.relatedServices && ind.relatedServices.length > 0 && (
          <div className="mb-14 rounded-2xl bg-blue-50/60 border border-blue-100 p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <div className="text-xs font-bold uppercase tracking-wider text-[#2563EB] mb-1">
                Recommended Services
              </div>
              <p className="text-sm text-slate-600">
                Explore how Divo pairs visual identity and conversion engineering for D2C brands.
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              {ind.relatedServices.map((rs) => (
                <Link
                  key={rs.href}
                  href={rs.href}
                  className="px-4 py-2 rounded-full bg-white border border-slate-200 text-xs font-semibold text-[#0F172A] hover:border-[#2563EB] hover:text-[#2563EB] transition-colors"
                  style={{ fontFamily: "var(--font-heading)" }}
                >
                  {rs.label}
                </Link>
              ))}
            </div>
          </div>
        )}

        <div className="mb-14">
          <h2 className="text-2xl sm:text-3xl font-bold text-[#0F172A] mb-5" style={{ fontFamily: "var(--font-heading)" }}>
            Frequently Asked Questions
          </h2>
          <div className="space-y-3">
            {ind.faqs.map((f) => (
              <div key={f.q} className="rounded-2xl bg-[#F8FAFC] border border-slate-200/80 p-6">
                <h3 className="text-base font-bold text-[#0F172A] mb-1.5" style={{ fontFamily: "var(--font-heading)" }}>
                  {f.q}
                </h3>
                <p className="text-slate-600 text-sm leading-relaxed">{f.a}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="pt-10 border-t border-slate-200/80">
          <div className="text-xs uppercase tracking-wider font-semibold text-slate-400 mb-3" style={{ fontFamily: "var(--font-heading)" }}>
            Industries We Serve
          </div>
          <div className="flex flex-wrap gap-2">
            {INDUSTRIES.map((item) => (
              <Link
                key={item.slug}
                href={`/industries/${item.slug}`}
                className={`px-4 py-2 rounded-full text-xs font-semibold transition-colors ${
                  item.slug === slug
                    ? "bg-[#2563EB] text-white"
                    : "bg-slate-100 text-slate-700 hover:bg-slate-200"
                }`}
                style={{ fontFamily: "var(--font-heading)" }}
              >
                {item.name}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
