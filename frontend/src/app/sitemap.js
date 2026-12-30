import { CASE_STUDIES, SITE_CONFIG } from "@/lib/constants";
import { ALL_LOCATIONS } from "@/lib/locations";
import { BLOG_POSTS } from "@/lib/blogs";
import { NAVI_MUMBAI_INTENT_PAGES } from "@/lib/naviMumbaiPages";
import { INDUSTRIES } from "@/lib/industries";

const SERVICE_SLUGS = [
  "web-development",
  "seo-optimization",
  "google-ads",
  "social-media-marketing",
  "branding-design",
  "content-marketing",
];

export default function Sitemap() {
  const now = new Date();

  return [
    { path: "", changeFrequency: "weekly", priority: 1.0 },
    { path: "/projects", changeFrequency: "weekly", priority: 0.9 },
    { path: "/blog", changeFrequency: "weekly", priority: 0.9 },
    { path: "/about", changeFrequency: "monthly", priority: 0.8 },
    ...BLOG_POSTS.map((post) => ({
      path: `/blog/${post.slug}`,
      changeFrequency: "monthly",
      priority: 0.85,
    })),
    ...NAVI_MUMBAI_INTENT_PAGES.map((p) => ({
      path: `/${p.slug}`,
      changeFrequency: "weekly",
      priority: 0.95,
    })),
    ...INDUSTRIES.map((ind) => ({
      path: `/industries/${ind.slug}`,
      changeFrequency: "monthly",
      priority: 0.9,
    })),
    ...SERVICE_SLUGS.map((slug) => ({
      path: `/services/${slug}`,
      changeFrequency: "monthly",
      priority: 0.9,
    })),
    ...ALL_LOCATIONS.map((loc) => ({
      path: `/locations/${loc.slug}`,
      changeFrequency: "monthly",
      priority: loc.slug === "navi-mumbai" || loc.slug === "pan-india" ? 0.95 : 0.85,
    })),
    ...CASE_STUDIES.map(({ slug }) => ({
      path: `/projects/${slug}`,
      changeFrequency: "monthly",
      priority: 0.85,
    })),
  ].map(({ path, changeFrequency, priority }) => ({
    url: `${SITE_CONFIG.url}${path}`,
    lastModified: now,
    changeFrequency,
    priority,
  }));
}
