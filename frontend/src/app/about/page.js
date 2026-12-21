import { HiOutlinePhone } from "react-icons/hi2";
import Link from "next/link";
import { TEAM_MEMBERS, SITE_CONFIG } from "@/lib/constants";
import SectionHeading from "@/components/ui/SectionHeading";

export const metadata = {
  alternates: { canonical: "/about" },
  title: "About Divo | Digital Marketing & Web Agency in Navi Mumbai",
  description:
    "Meet the founders and team behind Divo, a Mumbai-based digital marketing and web development agency crafting high-converting digital experiences.",
  openGraph: {
    title: "About Us | Divo",
    description:
      "Meet the founders and team behind Divo, crafting high-converting websites and marketing systems.",
    url: "/about",
    images: [{ url: "/divo-logo.jpg", width: 1024, height: 683, alt: "Divo Team" }],
  },
};

export default function AboutPage() {
  return (
    <div className="pt-28 sm:pt-32 pb-20 bg-white">
      <div className="container">
        {/* Hero Section */}
        <div className="rounded-3xl bg-[#F8FAFC] border border-slate-200/80 p-7 sm:p-12 lg:p-14 mb-16 relative overflow-hidden">
          <div
            className="pointer-events-none absolute -top-24 -right-24 w-80 h-80 rounded-full opacity-20 blur-[90px]"
            style={{ background: "#06B6D4" }}
          />
          <div className="max-w-3xl relative z-10">
            <span
              className="inline-block uppercase px-3 py-1 rounded-full bg-blue-50 text-[#2563EB] text-[11px] font-semibold tracking-wider mb-4"
              style={{ fontFamily: "var(--font-heading)" }}
            >
              Who We Are
            </span>
            <h1
              className="text-[#0F172A] mb-5 font-bold"
              style={{
                fontFamily: "var(--font-heading)",
                fontSize: "clamp(34px, 5.2vw, 60px)",
                lineHeight: 1.06,
                letterSpacing: "-0.03em",
              }}
            >
              Crafting Digital Excellence.
            </h1>
            <p className="text-slate-600 text-base sm:text-xl leading-relaxed max-w-2xl">
              We are a dedicated team of digital creators, strategists, and problem solvers.
              Our mission is to bridge the gap between complex technology and high-converting, user-centric design.
            </p>
          </div>
        </div>

        {/* Founders Section */}
        <section>
          <SectionHeading
            number="01"
            subtitle="Leadership"
            title="Meet the Founders."
          />

          <div className="grid md:grid-cols-2 gap-6 sm:gap-8 mt-8">
            {TEAM_MEMBERS.map((member, idx) => (
              <div
                key={member.name}
                className="group relative bg-white border border-slate-200/80 rounded-3xl p-6 sm:p-8 overflow-hidden shadow-xs hover:shadow-xl hover:border-slate-300/80 transition-all duration-300"
              >
                <div className="flex items-start gap-5 mb-6 relative z-10">
                  <div
                    className="w-16 h-16 sm:w-20 sm:h-20 shrink-0 flex items-center justify-center rounded-2xl text-2xl sm:text-3xl font-bold text-white shadow-sm"
                    style={{
                      background: idx === 0 ? "#2563EB" : "#8B5CF6",
                      fontFamily: "var(--font-heading)",
                    }}
                  >
                    {member.initials}
                  </div>
                  <div>
                    <h3
                      className="text-2xl sm:text-3xl text-[#0F172A] mb-1 font-bold"
                      style={{ fontFamily: "var(--font-heading)" }}
                    >
                      {member.name}
                    </h3>
                    <p className="text-sm sm:text-base font-semibold text-[#2563EB] mb-2">
                      {member.role}
                    </p>
                    {member.phone && (
                      <a
                        href={`tel:+91${member.phone}`}
                        className="inline-flex items-center gap-1.5 text-xs sm:text-sm text-slate-500 hover:text-[#0F172A] transition-colors"
                      >
                        <HiOutlinePhone size={14} />
                        +91 {member.phone.substring(0, 5)} {member.phone.substring(5)}
                      </a>
                    )}
                  </div>
                </div>

                <div className="relative z-10">
                  <p className="text-slate-600 text-[15px] leading-relaxed mb-7">
                    {member.bio}
                  </p>

                  <div>
                    <h4
                      className="text-slate-400 text-[11px] uppercase tracking-widest font-semibold mb-3"
                      style={{ fontFamily: "var(--font-heading)" }}
                    >
                      Expertise
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {member.expertise.map((skill) => (
                        <span
                          key={skill}
                          className="px-3 py-1 rounded-full text-xs font-medium text-slate-700 bg-slate-100 border border-slate-200/70"
                          style={{ fontFamily: "var(--font-heading)" }}
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Bottom CTA */}
        <div
          className="mt-16 rounded-3xl text-white p-7 sm:p-10 flex flex-col sm:flex-row items-center justify-between gap-6"
          style={{ background: "linear-gradient(135deg, #06B6D4 0%, #2563EB 55%, #8B5CF6 100%)" }}
        >
          <div>
            <h3 className="text-2xl font-bold mb-1" style={{ fontFamily: "var(--font-heading)" }}>
              Ready to grow your brand?
            </h3>
            <p className="text-white/85 text-sm">
              Let&apos;s discuss your website, SEO, or marketing goals.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 w-full sm:w-auto">
            <Link href="/projects" className="btn-outline !bg-white/15 !text-white !border-white/25 hover:!bg-white/25">
              View Work
            </Link>
            <a
              href={SITE_CONFIG.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white text-[#2563EB] font-semibold text-sm hover:bg-white/90 transition-colors"
            >
              Get in Touch ↗
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
