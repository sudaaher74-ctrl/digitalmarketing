import { CASE_STUDIES, SITE_CONFIG } from "@/lib/constants";

export default function sitemap() {
  return ["", "/about", "/projects", ...CASE_STUDIES.map(({ slug }) => `/projects/${slug}`)].map((path) => ({
    url: `${SITE_CONFIG.url}${path}`,
  }));
}
