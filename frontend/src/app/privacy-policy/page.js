import Link from "next/link";
import { SITE_CONFIG } from "@/lib/constants";

export const metadata = {
  title: "Privacy Policy | Divo",
  description:
    "Privacy Policy for divo.co.in explaining how Divo handles analytics, cookies, WhatsApp inquiries, and client contact information.",
  alternates: { canonical: "/privacy-policy" },
};

export default function PrivacyPolicyPage() {
  return (
    <div className="pt-28 sm:pt-32 pb-20 bg-white">
      <div className="container max-w-[820px]">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-slate-500 hover:text-[#2563EB] transition-colors mb-8"
          style={{ fontFamily: "var(--font-heading)" }}
        >
          ← Back to Home
        </Link>

        <h1
          className="text-[#0F172A] font-bold mb-3"
          style={{
            fontFamily: "var(--font-heading)",
            fontSize: "clamp(30px, 4.4vw, 46px)",
            lineHeight: 1.08,
            letterSpacing: "-0.03em",
          }}
        >
          Privacy Policy
        </h1>
        <p className="text-slate-500 text-sm mb-10 pb-6 border-b border-slate-200/80">
          Last updated: December 30, 2026 · Divo (divo.co.in)
        </p>

        <div className="space-y-8 text-slate-600 text-base leading-relaxed">
          <section>
            <h2 className="text-xl font-bold text-[#0F172A] mb-2" style={{ fontFamily: "var(--font-heading)" }}>
              1. Information We Collect
            </h2>
            <p>
              When you browse <strong>divo.co.in</strong>, we do not require account registration or collect personal data through on-site forms. If you choose to contact us via WhatsApp or phone, we receive the phone number, name, and project details you voluntarily share.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-[#0F172A] mb-2" style={{ fontFamily: "var(--font-heading)" }}>
              2. Analytics &amp; Cookies
            </h2>
            <p>
              We use <strong>Google Analytics 4</strong> (<code>G-948X1VDD6J</code>) and <strong>Vercel Web Analytics</strong> to understand aggregate page views, traffic sources, and button interactions (such as WhatsApp inquiry clicks). Google Analytics may set cookies in your browser to distinguish sessions. You can opt out via browser cookie controls or Google&apos;s Analytics Opt-out Browser Add-on.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-[#0F172A] mb-2" style={{ fontFamily: "var(--font-heading)" }}>
              3. How We Use Information
            </h2>
            <p>
              Information shared during a consultation is used solely to prepare project proposals, provide web development or SEO services, and communicate with you regarding your project. We never sell or rent your contact details to third parties.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-[#0F172A] mb-2" style={{ fontFamily: "var(--font-heading)" }}>
              4. Contact &amp; Data Requests
            </h2>
            <p>
              For any questions about this Privacy Policy or to request deletion of your inquiry records, call us at{" "}
              <a href={`tel:+${SITE_CONFIG.whatsapp}`} className="text-[#2563EB] underline">
                {SITE_CONFIG.phone}
              </a>{" "}
              or message us on{" "}
              <a href={SITE_CONFIG.whatsappUrl} target="_blank" rel="noopener noreferrer" className="text-[#2563EB] underline">
                WhatsApp
              </a>
              .
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
