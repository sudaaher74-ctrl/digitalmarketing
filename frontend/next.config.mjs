/** @type {import('next').NextConfig} */
const nextConfig = {
  async redirects() {
    const naviMumbaiRedirectSlugs = [
      "navi-mumbai",
      "vashi",
      "nerul",
      "kharghar",
      "belapur",
      "panvel",
      "airoli",
      "kopar-khairane",
      "seawoods",
      "kamothe",
      "kalamboli",
      "sanpada",
      "juinagar",
      "turbhe",
      "ghansoli",
      "ulwe",
    ];

    const mumbaiRedirectSlugs = [
      "andheri",
      "bandra",
      "powai",
      "dadar",
      "thane",
      "goregaon",
      "malad",
      "borivali",
      "lower-parel",
    ];

    const nationalRedirectSlugs = ["pan-india", "pune", "delhi-ncr", "bangalore"];

    return [
      ...naviMumbaiRedirectSlugs.map((slug) => ({
        source: `/locations/${slug}`,
        destination: "/digital-marketing-agency-navi-mumbai",
        permanent: true,
      })),
      ...mumbaiRedirectSlugs.map((slug) => ({
        source: `/locations/${slug}`,
        destination: "/locations/mumbai",
        permanent: true,
      })),
      ...nationalRedirectSlugs.map((slug) => ({
        source: `/locations/${slug}`,
        destination: "/services/seo-optimization",
        permanent: true,
      })),
    ];
  },
};

export default nextConfig;
