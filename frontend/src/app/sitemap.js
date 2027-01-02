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
  "performance-marketing",
];

const SITE_UPDATED = "2027-01-02";

export default function Sitemap() {
  return [
    { url: `${SITE_CONFIG.url}`, lastModified: SITE_UPDATED },
    { url: `${SITE_CONFIG.url}/projects`, lastModified: SITE_UPDATED },
    { url: `${SITE_CONFIG.url}/blog`, lastModified: SITE_UPDATED },
    { url: `${SITE_CONFIG.url}/about`, lastModified: SITE_UPDATED },
    { url: `${SITE_CONFIG.url}/privacy-policy`, lastModified: SITE_UPDATED },
    ...BLOG_POSTS.map((post) => ({
      url: `${SITE_CONFIG.url}/blog/${post.slug}`,
      lastModified: post.date,
    })),
    ...NAVI_MUMBAI_INTENT_PAGES.map((p) => ({
      url: `${SITE_CONFIG.url}/${p.slug}`,
      lastModified: SITE_UPDATED,
    })),
    ...INDUSTRIES.map((ind) => ({
      url: `${SITE_CONFIG.url}/industries/${ind.slug}`,
      lastModified: SITE_UPDATED,
    })),
    ...SERVICE_SLUGS.map((slug) => ({
      url: `${SITE_CONFIG.url}/services/${slug}`,
      lastModified: SITE_UPDATED,
    })),
    ...ALL_LOCATIONS.map((loc) => ({
      url: `${SITE_CONFIG.url}/locations/${loc.slug}`,
      lastModified: SITE_UPDATED,
    })),
    ...CASE_STUDIES.map(({ slug }) => ({
      url: `${SITE_CONFIG.url}/projects/${slug}`,
      lastModified: SITE_UPDATED,
    })),
  ];
}
