import { notFound } from "next/navigation";
import Link from "next/link";
import { BLOG_POSTS } from "@/lib/blogs";
import { SITE_CONFIG } from "@/lib/constants";

export function generateStaticParams() {
  return BLOG_POSTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const post = BLOG_POSTS.find((p) => p.slug === slug);
  if (!post) return { title: "Not Found" };

  return {
    title: post.metaTitle || `${post.title} | Divo`,
    description: post.metaDescription || post.excerpt,
    alternates: { canonical: `/blog/${slug}` },
    openGraph: {
      title: post.title,
      description: post.excerpt,
      url: `/blog/${slug}`,
      type: "article",
      images: [{ url: "/divo-logo.jpg", width: 1024, height: 683, alt: post.title }],
    },
  };
}

export default async function BlogPostPage({ params }) {
  const { slug } = await params;
  const post = BLOG_POSTS.find((p) => p.slug === slug);
  if (!post) notFound();

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        headline: post.title,
        description: post.excerpt,
        image: `${SITE_CONFIG.url}/divo-logo.jpg`,
        datePublished: post.date,
        dateModified: post.date,
        author: { "@type": "Person", name: "Sudarshan Aher", url: `${SITE_CONFIG.url}/about` },
        publisher: { "@type": "Organization", name: "Divo", url: SITE_CONFIG.url },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: SITE_CONFIG.url },
          { "@type": "ListItem", position: 2, name: "Blog", item: `${SITE_CONFIG.url}/blog` },
          { "@type": "ListItem", position: 3, name: post.title, item: `${SITE_CONFIG.url}/blog/${post.slug}` },
        ],
      },
    ],
  };

  return (
    <article className="pt-28 sm:pt-32 pb-20 bg-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <div className="container max-w-[820px]">
        <Link
          href="/blog"
          className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-slate-500 hover:text-[#2563EB] transition-colors mb-8"
          style={{ fontFamily: "var(--font-heading)" }}
        >
          ← Back to Blog
        </Link>

        <div className="flex items-center gap-3 mb-4">
          <span
            className="px-3 py-1 rounded-full bg-blue-50 text-[#2563EB] text-[11px] font-semibold uppercase tracking-wider"
            style={{ fontFamily: "var(--font-heading)" }}
          >
            {post.category}
          </span>
          <span className="text-xs text-slate-400">{post.readTime}</span>
        </div>

        <h1
          className="text-[#0F172A] font-bold mb-5"
          style={{
            fontFamily: "var(--font-heading)",
            fontSize: "clamp(30px, 4.4vw, 48px)",
            lineHeight: 1.08,
            letterSpacing: "-0.03em",
          }}
        >
          {post.title}
        </h1>

        <p className="text-slate-600 text-lg leading-relaxed pb-8 mb-10 border-b border-slate-200/80">
          {post.excerpt}
        </p>

        <div className="space-y-8">
          {post.sections.map((sec) => (
            <section key={sec.heading}>
              <h2
                className="text-xl sm:text-2xl font-bold text-[#0F172A] mb-3"
                style={{ fontFamily: "var(--font-heading)" }}
              >
                {sec.heading}
              </h2>
              <p className="text-slate-600 text-base leading-relaxed">{sec.body}</p>
            </section>
          ))}
        </div>

        {post.relatedLinks && post.relatedLinks.length > 0 && (
          <div className="mt-10 pt-8 border-t border-slate-200/80">
            <div className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-3" style={{ fontFamily: "var(--font-heading)" }}>
              Explore Related Divo Services
            </div>
            <div className="flex flex-wrap gap-3">
              {post.relatedLinks.map((rl) => (
                <Link
                  key={rl.href}
                  href={rl.href}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-blue-50 text-[#2563EB] text-sm font-semibold hover:bg-blue-100 transition-colors"
                >
                  {rl.label} →
                </Link>
              ))}
            </div>
          </div>
        )}

        <div className="mt-14 rounded-3xl bg-[#F8FAFC] border border-slate-200/80 p-7 sm:p-9 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div>
            <h3 className="text-xl font-bold text-[#0F172A] mb-1" style={{ fontFamily: "var(--font-heading)" }}>
              Ready to grow your rankings &amp; leads?
            </h3>
            <p className="text-slate-600 text-sm">
              Talk directly with Divo on WhatsApp for a custom roadmap.
            </p>
          </div>
          <a
            href={SITE_CONFIG.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-lime shrink-0"
          >
            Chat on WhatsApp ↗
          </a>
        </div>
      </div>
    </article>
  );
}
