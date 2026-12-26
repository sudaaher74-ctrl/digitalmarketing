import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { CASE_STUDIES, SITE_CONFIG } from "@/lib/constants";
import GalaxyBackground from "@/components/ui/GalaxyBackground";

// Strip leading emoji/symbol characters for clean editorial headings
function cleanHeading(text = "") {
  return text.replace(/^[\p{Emoji}\p{Extended_Pictographic}\uFE0F\u200D\s]+/u, "").trim();
}

export function generateStaticParams() {
  return CASE_STUDIES.map((study) => ({
    slug: study.slug,
  }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const study = CASE_STUDIES.find((s) => s.slug === slug);
  if (!study) return { title: "Not Found" };

  return {
    title: `${study.title} | ${study.category} Case Study | Divo`,
    alternates: { canonical: `/projects/${slug}` },
    description: study.metaDescription || study.solution || study.challenge,
    openGraph: {
      title: `${study.title} | Case Study | Divo`,
      description: study.metaDescription || study.solution || study.challenge,
      url: `/projects/${slug}`,
      images: [
        {
          url: `/projects/${study.slug}.png`,
          width: study.imageWidth || 1040,
          height: study.imageHeight || 650,
          alt: `${study.title} ${study.projectType === "app" ? "app screen" : study.projectType === "software" ? "software preview" : "website preview"}`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: `${study.title} | Case Study | Divo`,
      description: study.metaDescription || study.solution || study.challenge,
      images: [`/projects/${study.slug}.png`],
    },
  };
}

export default async function ProjectPage({ params }) {
  const { slug } = await params;
  const currentIndex = CASE_STUDIES.findIndex((s) => s.slug === slug);
  const study = CASE_STUDIES[currentIndex];

  if (!study) {
    notFound();
  }

  const nextStudy = CASE_STUDIES[(currentIndex + 1) % CASE_STUDIES.length];
  const cleanDomain = (study.link || "").replace(/^https?:\/\//, "");

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SITE_CONFIG.url },
      { "@type": "ListItem", position: 2, name: "Projects", item: `${SITE_CONFIG.url}/projects` },
      { "@type": "ListItem", position: 3, name: study.title, item: `${SITE_CONFIG.url}/projects/${study.slug}` },
    ],
  };

  return (
    <div className="pt-24 sm:pt-28 pb-20 relative overflow-hidden min-h-screen bg-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <GalaxyBackground />
      <div className="container relative z-10">
        {/* Back Breadcrumb */}
        <Link
          href="/projects"
          className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-slate-500 hover:text-[#2563EB] transition-colors mb-8"
          style={{ fontFamily: "var(--font-heading)" }}
        >
          <span>←</span> All Case Studies
        </Link>

        {/* 2-Column Split Hero */}
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-center pb-12 border-b border-slate-200/80">
          <div className="lg:col-span-5">
            <span
              className="inline-block uppercase px-3 py-1 rounded-full bg-blue-50 text-[#2563EB] text-[11px] font-semibold tracking-wider mb-4"
              style={{ fontFamily: "var(--font-heading)" }}
            >
              {study.category}
            </span>

            <h1
              className="text-[#0F172A] mb-4 font-bold"
              style={{
                fontFamily: "var(--font-heading)",
                fontSize: "clamp(36px, 4.8vw, 56px)",
                lineHeight: 1.05,
                letterSpacing: "-0.03em",
              }}
            >
              {study.title}
            </h1>

            <p className="text-slate-600 text-base sm:text-[17px] leading-relaxed mb-6">
              {study.solution}
            </p>

            <div className="flex flex-wrap gap-2 mb-8">
              {study.services.map((s) => (
                <span
                  key={s}
                  className="px-3 py-1 text-xs font-medium text-slate-700 rounded-full bg-slate-100 border border-slate-200/80"
                  style={{ fontFamily: "var(--font-heading)" }}
                >
                  {s}
                </span>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-3">
              {study.link && (
                <a
                href={study.link}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-lime !py-3 !px-6"
              >
                {study.projectType === "app" ? "Open App" : study.projectType === "software" ? "Open Live Software" : "Visit Live Website"} ↗
              </a>
              )}
              <a
                href={SITE_CONFIG.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-outline !py-3 !px-5"
              >
                Build Similar
              </a>
            </div>
          </div>

          {/* Right: Framed Website Preview */}
          <div className="lg:col-span-7">
            <div className="rounded-2xl sm:rounded-3xl bg-[#F5F7FA] p-3 sm:p-5 border border-slate-200/80">
              <div className={study.projectType === "app" ? "mx-auto w-[min(74%,340px)] rounded-[36px] border-[8px] border-slate-900 overflow-hidden bg-black shadow-xl" : "rounded-xl sm:rounded-2xl overflow-hidden bg-white border border-slate-200 shadow-lg"}>
                {!study.projectType && <div className="flex items-center justify-between px-4 py-2.5 bg-slate-50 border-b border-slate-200">
                  <div className="flex items-center gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-slate-300" />
                    <span className="w-2.5 h-2.5 rounded-full bg-slate-300" />
                    <span className="w-2.5 h-2.5 rounded-full bg-slate-300" />
                  </div>
                  <span className="text-[11px] text-slate-400 font-medium">{study.projectType ? `${study.title} · Preview` : cleanDomain}</span>
                  <span className="w-8" />
                </div>}
                <div className={study.projectType === "app" ? "relative aspect-[436/846] w-full bg-black" : "relative aspect-[16/10] w-full bg-slate-100"}>
                  <Image
                    src={`/projects/${study.slug}.png`}
                    alt={`${study.title} ${study.projectType === "app" ? "app screen" : study.projectType === "software" ? "software dashboard" : "website homescreen"}`}
                    fill
                    sizes="(max-width: 1024px) 100vw, 58vw"
                    className={study.projectType === "app" ? "object-cover object-top" : "object-cover object-top"}
                    priority
                  />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Horizontal Metrics & Challenge Strip */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-5 my-12">
          <div className="md:col-span-7 rounded-2xl p-6 sm:p-7 bg-[#F8FAFC] border border-slate-200/80 flex flex-col justify-center">
            <div
              className="text-[11px] uppercase tracking-wider font-semibold text-slate-400 mb-2"
              style={{ fontFamily: "var(--font-heading)" }}
            >
              The Challenge
            </div>
            <p className="text-slate-700 text-[15px] sm:text-base leading-relaxed">
              {study.challenge}
            </p>
          </div>

          <div className="md:col-span-5 grid grid-cols-2 gap-4">
            {study.metrics.map((m, idx) => (
              <div
                key={m.l}
                className="rounded-2xl p-6 flex flex-col justify-center text-white"
                style={{
                  background:
                    idx === 0
                      ? "linear-gradient(135deg, #10D95E 0%, #06B6D4 100%)"
                      : "linear-gradient(135deg, #2563EB 0%, #8B5CF6 60%, #EC4899 100%)",
                }}
              >
                <div
                  className="text-3xl sm:text-4xl font-bold"
                  style={{ fontFamily: "var(--font-heading)", letterSpacing: "-0.03em" }}
                >
                  {m.v}
                </div>
                <div className="text-xs uppercase tracking-wider font-medium mt-1.5 text-white/85">
                  {m.l}
                </div>
              </div>
            ))}
          </div>
        </div>

        {study.screenshots?.length > 0 && (
          <section className="my-12" aria-labelledby="project-screenshots">
            <h2 id="project-screenshots" className="text-2xl sm:text-3xl font-bold text-[#0F172A] mb-6" style={{ fontFamily: "var(--font-heading)" }}>
              {study.projectType === "app" ? "Inside the App" : "Inside the Software"}
            </h2>
            <div className={study.projectType === "app" ? "grid grid-cols-1 md:grid-cols-3 gap-6 items-start" : "space-y-6"}>
              {study.screenshots.map((screenshot) => (
                <figure key={screenshot.src} className="rounded-2xl overflow-hidden border border-slate-200 bg-[#F8FAFC]">
                  <a href={screenshot.src} target="_blank" rel="noopener noreferrer" aria-label={`View ${screenshot.title.toLowerCase()} screenshot at full size (opens in a new tab)`}>
                    <Image src={screenshot.src} alt={screenshot.alt} width={screenshot.width || 2560} height={screenshot.height || 1664} sizes={study.projectType === "app" ? "(max-width: 768px) 100vw, 33vw" : "(max-width: 1280px) 100vw, 1280px"} className="w-full h-auto" />
                  </a>
                  <figcaption className="p-5 sm:p-6 text-sm text-slate-600 leading-relaxed">
                    <h3 className="text-base font-semibold text-[#0F172A] mb-1">{screenshot.title}</h3>
                    {screenshot.caption}
                  </figcaption>
                </figure>
              ))}
            </div>
          </section>
        )}

        {/* Structured Full-Width Case Study Sections */}
        <div className="space-y-12">
          {study.details &&
            study.details.map((section, idx) => (
              <section
                key={idx}
                className="pt-10 border-t border-slate-200/80"
              >
                <div className="flex items-center gap-3 mb-4">
                  <span
                    className="text-xs font-bold px-2.5 py-1 rounded-full bg-blue-50 text-[#2563EB]"
                    style={{ fontFamily: "var(--font-heading)" }}
                  >
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                  <h2
                    className="text-2xl sm:text-3xl font-bold text-[#0F172A]"
                    style={{ fontFamily: "var(--font-heading)" }}
                  >
                    {cleanHeading(section.title)}
                  </h2>
                </div>

                {section.content && (
                  <p className="text-slate-600 text-base sm:text-[17px] leading-relaxed max-w-4xl mb-6">
                    {section.content}
                  </p>
                )}

                {/* 2-Column Feature Cards for Items */}
                {section.items && (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {section.items.map((item, i) => (
                      <div
                        key={i}
                        className="rounded-2xl bg-white border border-slate-200/80 p-5 shadow-xs flex items-start gap-3.5"
                      >
                        <span className="w-6 h-6 rounded-full bg-[#10D95E] text-white grid place-items-center shrink-0 text-xs font-bold mt-0.5">
                          ✓
                        </span>
                        <div className="text-[14.5px] leading-relaxed text-slate-600">
                          <strong
                            className="text-[#0F172A] font-semibold block mb-0.5"
                            style={{ fontFamily: "var(--font-heading)" }}
                          >
                            {cleanHeading(item.label)}
                          </strong>
                          {item.desc}
                        </div>
                      </div>
                    ))}
                  </div>
                )}

                {/* 2-Column Bento Grid for Subsections (e.g. Frontend & Backend) */}
                {section.subsections && (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-4">
                    {section.subsections.map((sub, i) => (
                      <div
                        key={i}
                        className="bg-[#F8FAFC] border border-slate-200/80 p-6 sm:p-7 rounded-2xl flex flex-col"
                      >
                        <h3
                          className="text-lg sm:text-xl font-bold text-[#0F172A] mb-2"
                          style={{ fontFamily: "var(--font-heading)" }}
                        >
                          {cleanHeading(sub.title)}
                        </h3>
                        {sub.desc && (
                          <p className="text-slate-600 text-sm mb-5 leading-relaxed">
                            {sub.desc}
                          </p>
                        )}

                        {sub.items && (
                          <ul className="space-y-3 mt-auto">
                            {sub.items.map((subItem, j) => (
                              <li
                                key={j}
                                className="text-slate-600 text-[14px] leading-relaxed flex items-start gap-2.5 bg-white p-3.5 rounded-xl border border-slate-200/60"
                              >
                                <span className="text-[#2563EB] font-bold mt-0.5">•</span>
                                <div>
                                  <strong className="text-[#0F172A] font-semibold">
                                    {cleanHeading(subItem.label)}
                                  </strong>
                                  {subItem.desc ? `: ${subItem.desc}` : ""}
                                </div>
                              </li>
                            ))}
                          </ul>
                        )}
                      </div>
                    ))}
                  </div>
                )}
              </section>
            ))}
        </div>

        {/* Bottom Next Project + CTA Strip */}
        <div className="mt-16 pt-10 border-t border-slate-200/80 flex flex-col sm:flex-row items-center justify-between gap-6">
          <Link
            href={`/projects/${nextStudy.slug}`}
            className="group flex items-center gap-4 p-4 pr-6 rounded-2xl bg-[#F8FAFC] border border-slate-200/80 hover:border-[#2563EB] transition-colors w-full sm:w-auto"
          >
            <div className="relative w-16 h-12 rounded-lg overflow-hidden shrink-0 border border-slate-200">
              <Image
                src={`/projects/${nextStudy.slug}.png`}
                alt={nextStudy.title}
                fill
                sizes="64px"
                className="object-cover object-top"
              />
            </div>
            <div>
              <div className="text-[11px] uppercase tracking-wider text-slate-400 font-semibold">
                Next Case Study
              </div>
              <div
                className="text-base font-bold text-[#0F172A] group-hover:text-[#2563EB] transition-colors"
                style={{ fontFamily: "var(--font-heading)" }}
              >
                {nextStudy.title} →
              </div>
            </div>
          </Link>

          <a
            href={SITE_CONFIG.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-lime w-full sm:w-auto justify-center"
          >
            Start a Project Like This ↗
          </a>
        </div>
      </div>
    </div>
  );
}
