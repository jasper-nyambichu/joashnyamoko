"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

interface NavLink {
  href: string;
  label: string;
}

const NAV_LINKS: NavLink[] = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/development", label: "Development" },
  { href: "/news", label: "News" },
  { href: "/gallery", label: "Gallery" },
  { href: "/get-involved", label: "Get Involved" },
];

export default function Sidebar() {
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const pathname = usePathname();
  const close = () => setIsOpen(false);

  return (
    <>
      <header className="bg-charcoal/95 backdrop-blur-md sticky top-0 z-50 shadow-lg border-b border-emerald/20">
        <div className="flex items-center justify-between gap-4 w-full px-4 md:px-8 max-w-[1320px] mx-auto h-16 md:h-18 lg:h-20">

          {/* Logo — scales down on smaller screens to prevent overflow */}
          <Link
            href="/"
            onClick={close}
            className="font-bold text-white tracking-tight shrink-0 text-base sm:text-lg lg:text-xl leading-tight"
            style={{ fontFamily: "Outfit, sans-serif" }}
          >
            Hon. Joash Nyamoko
          </Link>

          {/* Desktop nav — only visible at lg+ where there's enough room */}
          <nav className="hidden lg:flex items-center gap-5 xl:gap-7">
            {NAV_LINKS.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`nav-link text-[13px] xl:text-sm font-medium whitespace-nowrap transition-colors ${
                    isActive ? "text-gold active" : "text-white/80 hover:text-white"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          {/* Right side: compact CTA (lg+) + hamburger (below lg) */}
          <div className="flex items-center gap-3 shrink-0">
            {/* Compact CTA button — fits inside the topbar height */}
            <Link
              href="/get-involved#donate"
              className="hidden lg:inline-flex items-center gap-2 bg-gradient-to-r from-gold to-gold-light text-white font-bold text-[11px] tracking-widest uppercase px-5 py-2.5 rounded-full whitespace-nowrap transition-all hover:brightness-110 hover:-translate-y-px shadow-md hover:shadow-lg"
              style={{ fontFamily: "DM Sans, sans-serif" }}
            >
              Support Campaign
            </Link>

            {/* Hamburger — visible below lg, always shrink-0 so it never gets clipped */}
            <button
              aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={isOpen}
              onClick={() => setIsOpen((prev) => !prev)}
              className="lg:hidden shrink-0 text-white hover:text-gold transition-colors p-1.5 rounded-md hover:bg-white/10 relative z-[60]"
            >
              <span className="material-symbols-outlined" style={{ fontSize: "28px" }}>
                {isOpen ? "close" : "menu"}
              </span>
            </button>
          </div>
        </div>
      </header>

      {/* Mobile backdrop */}
      <div
        onClick={close}
        aria-hidden="true"
        className={`fixed inset-0 bg-black/50 z-40 transition-opacity duration-300 lg:hidden ${
          isOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
      />

      {/* Mobile drawer */}
      <aside
        className={`fixed top-0 right-0 h-full w-72 sm:w-80 bg-charcoal z-50 shadow-2xl transform transition-transform duration-300 ease-in-out lg:hidden ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        {/* Drawer header */}
        <div className="flex items-center justify-between px-8 h-16 border-b border-emerald/20">
          <span
            className="text-white font-bold text-base"
            style={{ fontFamily: "Outfit, sans-serif" }}
          >
            Navigation
          </span>
          <button
            onClick={close}
            aria-label="Close menu"
            className="text-white/70 hover:text-gold transition-colors p-1"
          >
            <span className="material-symbols-outlined" style={{ fontSize: "24px" }}>close</span>
          </button>
        </div>

        <nav className="flex flex-col gap-1 px-8 py-6 h-[calc(100%-64px)] overflow-y-auto">
          {NAV_LINKS.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                onClick={close}
                className={`py-3.5 border-b border-white/10 text-sm font-medium tracking-wide transition-colors ${
                  isActive ? "text-gold" : "text-white/75 hover:text-white"
                }`}
                style={{ fontFamily: "DM Sans, sans-serif" }}
              >
                {link.label}
              </Link>
            );
          })}

          <Link
            href="/get-involved#donate"
            onClick={close}
            className="mt-8 btn-gold text-center justify-center"
          >
            SUPPORT THE CAMPAIGN
          </Link>
        </nav>
      </aside>
    </>
  );
}
