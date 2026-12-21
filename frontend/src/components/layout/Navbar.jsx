"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { HiOutlineBars3, HiXMark, HiOutlinePhone } from "react-icons/hi2";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { SITE_CONFIG, CASE_STUDIES } from "@/lib/constants";

const NAV_LINKS = [
  { label: "About", href: "/about" },
  { label: "Services", href: "/#services" },
  { label: "Projects", isDropdown: true, href: "/projects" },
  { label: "Process", href: "/#process" },
  { label: "FAQ", href: "/#faq" },
];

const Logo = ({ lightText }) => (
  <div className="flex items-center gap-3">
    <span className="relative block w-10 h-10 shrink-0 overflow-hidden rounded-xl bg-white shadow-xs">
      <Image src="/divo-logo.jpg" alt="Divo logo" fill sizes="40px" className="object-cover" />
    </span>
    <span
      className={`text-lg font-semibold transition-colors ${lightText ? "text-white" : "text-[var(--text)]"}`}
      style={{ fontFamily: "var(--font-heading)" }}
    >
      Divo
    </span>
  </div>
);

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();
  const isHome = pathname === "/";
  const lightNav = isHome && !scrolled;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [mobileOpen]);

  return (
    <>
      <motion.nav
        initial={{ y: -80 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className="fixed top-0 left-0 right-0 z-50 transition-all duration-300"
        style={
          scrolled || !isHome
            ? {
                background: "rgba(255,255,255,0.92)",
                backdropFilter: "blur(14px)",
                WebkitBackdropFilter: "blur(14px)",
                borderBottom: "1px solid var(--hair)",
              }
            : { borderBottom: "1px solid transparent", paddingTop: "14px" }
        }
      >
        <div className="container flex items-center justify-between h-[70px]">
          <Link href="/"><Logo lightText={lightNav} /></Link>

          <div className="hidden min-[900px]:flex items-center gap-8">
            {NAV_LINKS.map((link) => (
              link.isDropdown ? (
                <div key={link.label} className="relative group">
                  <Link
                    href={link.href}
                    className={`text-xs uppercase tracking-widest font-medium transition-colors py-6 flex items-center gap-1.5 cursor-pointer ${
                      lightNav ? "text-white/90 hover:text-white" : "text-[var(--muted)] hover:text-[var(--text)]"
                    }`}
                  >
                    {link.label} <span className="text-[9px] opacity-70">▼</span>
                  </Link>
                  <div className="absolute top-[60px] left-[-20px] min-w-[220px] bg-white border border-[var(--hair)] rounded-2xl overflow-hidden opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 flex flex-col translate-y-2 group-hover:translate-y-0 shadow-xl">
                    {CASE_STUDIES.map(study => (
                      <Link key={study.slug} href={`/projects/${study.slug}`} className="px-5 py-3.5 hover:bg-[var(--panel)] text-[var(--muted)] hover:text-[var(--sky)] border-b border-[var(--hair)] transition-colors text-[13px] font-medium flex items-center justify-between">
                        {study.title}
                        <span className="opacity-0 group-hover:opacity-100 transition-opacity">↗</span>
                      </Link>
                    ))}
                    <Link href="/projects" className="px-5 py-3.5 hover:bg-[var(--panel)] text-[var(--muted)] hover:text-[var(--text)] transition-colors text-[13px] font-medium flex items-center justify-between">
                      View All Projects
                      <span className="opacity-0 group-hover:opacity-100 transition-opacity">→</span>
                    </Link>
                  </div>
                </div>
              ) : (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`text-xs uppercase tracking-widest font-medium transition-colors py-4 ${
                    lightNav ? "text-white/90 hover:text-white" : "text-[var(--muted)] hover:text-[var(--text)]"
                  }`}
                >
                  {link.label}
                </Link>
              )
            ))}
            <a
              href={SITE_CONFIG.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-lime !py-2.5 !px-5 !text-xs uppercase tracking-wider"
            >
              Get in touch
            </a>
          </div>

          <button
            onClick={() => setMobileOpen(true)}
            className={`min-[900px]:hidden p-2 ${lightNav ? "text-white" : "text-[var(--text)]"}`}
            aria-label="Open menu"
          >
            <HiOutlineBars3 size={26} />
          </button>
        </div>
      </motion.nav>

      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-[55] bg-slate-900/25 backdrop-blur-xs min-[900px]:hidden"
              onClick={() => setMobileOpen(false)}
            />
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ duration: 0.35, ease: [0.4, 0, 0.2, 1] }}
              className="fixed top-0 right-0 bottom-0 z-[60] w-[78%] max-w-[340px] min-[900px]:hidden px-8 pt-24 pb-8 flex flex-col gap-1.5 overflow-y-auto"
              style={{ background: "#FFFFFF", borderLeft: "1px solid var(--hair)" }}
            >
              <button
                onClick={() => setMobileOpen(false)}
                className="absolute top-6 right-6 text-[var(--text)]"
                aria-label="Close menu"
              >
                <HiXMark size={28} />
              </button>
              {NAV_LINKS.map((link) => (
                link.isDropdown ? (
                  <div key={link.label} className="border-b border-[var(--hair)] flex flex-col py-3">
                    <Link href={link.href} onClick={() => setMobileOpen(false)} className="text-xl font-medium text-[var(--text)] mb-3" style={{ fontFamily: "var(--font-heading)" }}>{link.label}</Link>
                    <div className="flex flex-col pl-4 gap-3">
                      {CASE_STUDIES.map(study => (
                        <Link key={study.slug} href={`/projects/${study.slug}`} onClick={() => setMobileOpen(false)} className="text-[var(--muted)] hover:text-[var(--sky)] text-[15px] flex items-center justify-between pr-4">
                          {study.title} <span>↗</span>
                        </Link>
                      ))}
                      <Link href="/projects" onClick={() => setMobileOpen(false)} className="text-[var(--muted)] hover:text-[var(--text)] text-[15px] flex items-center justify-between pr-4 mt-2">
                        View All Projects <span>→</span>
                      </Link>
                    </div>
                  </div>
                ) : (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    className="py-3.5 text-xl font-medium text-[var(--text)] border-b border-[var(--hair)]"
                    style={{ fontFamily: "var(--font-heading)" }}
                  >
                    {link.label}
                  </Link>
                )
              ))}
              <div className="mt-6 flex flex-col gap-3">
                <a
                  href={SITE_CONFIG.whatsappUrl}
                  target="_blank" rel="noopener noreferrer"
                  onClick={() => setMobileOpen(false)}
                  className="btn-lime w-full justify-center"
                >
                  Get in touch →
                </a>
                <a
                  href={`tel:+${SITE_CONFIG.whatsapp}`}
                  onClick={() => setMobileOpen(false)}
                  className="btn-outline w-full justify-center"
                >
                  <HiOutlinePhone size={16} />
                  {SITE_CONFIG.phone}
                </a>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
