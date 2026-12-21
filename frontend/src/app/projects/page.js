import CaseStudies from "@/components/sections/CaseStudies";
import GalaxyBackground from "@/components/ui/GalaxyBackground";

export const metadata = {
  alternates: { canonical: "/projects" },
  title: "Projects | Divo",
  description: "View our portfolio of case studies and successful digital marketing projects.",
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
