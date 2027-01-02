import Link from "next/link";
import { BLOG_POSTS } from "@/lib/blogs";
import { SITE_CONFIG } from "@/lib/constants";

export const metadata = {
  title: "Web Development & Local SEO Blog, Mumbai | Divo",
  description:
    "Actionable guides and real case studies on web development, local SEO in Mumbai & Navi Mumbai, Pan-India growth, and AI search visibility.",
  alternates: { canonical: "/blog" },
  openGraph: {
    title: "Blog & SEO Insights | Divo",
    description:
      "Real case studies and guides on web development, local SEO in Navi Mumbai & Mumbai, and scaling Pan-India.",
    url: "/blog",
    images: [{ url: "/divo-logo.jpg", width: 1024, height: 683, alt: "Divo Blog" }],
  },
};

export default function BlogIndexPage() {
  return (
    <div className="pt-28 sm:pt-32 pb-20 bg-white">
      <div className="container max-w-[1060px]">
        <div className="rounded-3xl bg-[#F8FAFC] border border-slate-200/80 p-7 sm:p-12 mb-12">
          <span
            className="inline-block uppercase px-3 py-1 rounded-full bg-blue-50 text-[#2563EB] text-[11px] font-semibold tracking-wider mb-4"
            style={{ fontFamily: "var(--font-heading)" }}
          >
            Insights &amp; Playbooks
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
            Growth Playbooks &amp; Case Breakdowns.
          </h1>
          <p className="text-slate-600 text-base sm:text-lg max-w-2xl leading-relaxed">
            Real strategies we use to rank businesses in Navi Mumbai, Mumbai, Pan-India, and global markets.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {BLOG_POSTS.map((post) => (
            <Link
              key={post.slug}
              href={`/blog/${post.slug}`}
              className="group rounded-3xl bg-white border border-slate-200/80 p-7 shadow-xs hover:shadow-xl hover:border-[#2563EB]/40 transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-3 mb-4">
                  <span
                    className="px-3 py-1 rounded-full bg-blue-50 text-[#2563EB] text-[11px] font-semibold uppercase tracking-wider"
                    style={{ fontFamily: "var(--font-heading)" }}
                  >
                    {post.category}
                  </span>
                  <span className="text-xs text-slate-400">{post.readTime}</span>
                </div>

                <h2
                  className="text-xl sm:text-2xl font-bold text-[#0F172A] group-hover:text-[#2563EB] transition-colors mb-3"
                  style={{ fontFamily: "var(--font-heading)" }}
                >
                  {post.title}
                </h2>
                <p className="text-slate-600 text-sm leading-relaxed mb-6">
                  {post.excerpt}
                </p>
              </div>

              <div className="flex items-center justify-between pt-4 border-t border-slate-100 text-xs font-semibold text-[#2563EB]">
                <span>Read Article</span>
                <span>→</span>
              </div>
            </Link>
          ))}
        </div>

        <div className="mt-14 rounded-3xl bg-[#2563EB] text-white p-7 sm:p-10 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div>
            <h2 className="text-2xl font-bold mb-1" style={{ fontFamily: "var(--font-heading)" }}>
              Want results like these for your business?
            </h2>
            <p className="text-white/85 text-sm">
              Message us on WhatsApp for a free website &amp; SEO audit.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 shrink-0">
            <Link
              href="/services/seo-optimization"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-white/15 text-white font-semibold text-sm hover:bg-white/25 transition-colors"
            >
              SEO Optimization →
            </Link>
            <a
              href={SITE_CONFIG.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white text-[#2563EB] font-semibold text-sm hover:bg-white/90 transition-colors"
            >
              Get Free Audit ↗
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
