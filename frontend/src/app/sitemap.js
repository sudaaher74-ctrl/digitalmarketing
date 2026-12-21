import { CASE_STUDIES, SITE_CONFIG } from "@/lib/constants";

const SERVICE_SLUGS = [
  "web-development",
  "seo-optimization",
  "google-ads",
  "social-media-marketing",
  "branding-design",
  "content-marketing",
];

export default function Sitemap() {
  return [
    "",
    "/about",
    "/projects",
    ...SERVICE_SLUGS.map((slug) => `/services/${slug}`),
    ...CASE_STUDIES.map(({ slug }) => `/projects/${slug}`),
  ].map((path) => ({
    url: `${SITE_CONFIG.url}${path}`,
  }));
}
