import CaseStudies from "@/components/sections/CaseStudies";
import GalaxyBackground from "@/components/ui/GalaxyBackground";

export const metadata = {
  alternates: { canonical: "/projects" },
  title: "Projects & Case Studies | Divo",
  description:
    "Explore Divo's portfolio of custom websites, e-commerce platforms, SEO campaigns, and branding case studies with measurable ROI.",
  openGraph: {
    title: "Projects & Case Studies | Divo",
    description:
      "Explore Divo's portfolio of custom websites, e-commerce stores, and digital marketing case studies.",
    url: "/projects",
    images: [{ url: "/divo-logo.jpg", width: 1024, height: 683, alt: "Divo Case Studies" }],
  },
};

export default function ProjectsPage() {
  return (
    <div className="pt-20 sm:pt-24 pb-12 relative min-h-screen overflow-hidden bg-white">
      <GalaxyBackground />
      <div className="relative z-10">
        <CaseStudies showFilters />
      </div>
    </div>
  );
}
