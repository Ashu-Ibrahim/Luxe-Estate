"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

const propertyTypes = [
  { href: "/listings?type=Villa", label: "Villas", note: "Freehold houses across DHA" },
  { href: "/listings?type=Apartment", label: "Apartments", note: "Gated, resort-style living" },
  { href: "/listings?type=Penthouse", label: "Penthouses", note: "Full-floor city residences" },
  { href: "/listings?type=Commercial", label: "Commercial", note: "Offices and retail frontage" },
];

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/neighborhoods", label: "Communities" },
  { href: "/about", label: "Our Story" },
  { href: "/insights", label: "Insights" },
];

export default function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [propertiesOpen, setPropertiesOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const linkClass = (active: boolean) =>
    `font-heading text-[13px] uppercase tracking-[0.14em] transition-colors ${
      active ? "text-white" : "text-white/70 hover:text-white"
    }`;

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled ? "bg-maroon-deep shadow-[0_4px_20px_-8px_rgba(0,0,0,0.4)]" : "bg-maroon"
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5 md:px-10">
        <Link href="/" className="font-display text-2xl tracking-wide text-white">
          Luxe<span className="text-maroon-pale italic"> Estate</span>
        </Link>

        <nav className="hidden items-center gap-8 md:flex">
          <Link href="/" className={linkClass(pathname === "/")}>
            Home
          </Link>

          <div
            className="relative"
            onMouseEnter={() => setPropertiesOpen(true)}
            onMouseLeave={() => setPropertiesOpen(false)}
          >
            <Link href="/listings" className={linkClass(pathname.startsWith("/listings"))}>
              Properties
            </Link>
            {propertiesOpen && (
              <div className="absolute left-1/2 top-full w-80 -translate-x-1/2 pt-3">
                <div className="rounded-xl border border-line bg-white py-3 shadow-[0_25px_50px_-15px_rgba(32,26,25,0.35)]">
                  {propertyTypes.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      className="flex items-center justify-between px-5 py-3 hover:bg-maroon-pale/40"
                    >
                      <span>
                        <span className="block font-heading text-[13px] text-ink">{item.label}</span>
                        <span className="block text-xs text-stone">{item.note}</span>
                      </span>
                      <span className="text-maroon">&rarr;</span>
                    </Link>
                  ))}
                  <div className="mt-1 border-t border-line px-5 pt-3">
                    <Link
                      href="/listings"
                      className="font-heading text-xs uppercase tracking-[0.14em] text-maroon hover:text-maroon-soft"
                    >
                      View All Listings &rarr;
                    </Link>
                  </div>
                </div>
              </div>
            )}
          </div>

          {navLinks.slice(1).map((link) => (
            <Link key={link.href} href={link.href} className={linkClass(pathname === link.href)}>
              {link.label}
            </Link>
          ))}

          <Link
            href="/contact"
            className="rounded-full bg-white px-6 py-2.5 font-heading text-[13px] uppercase tracking-[0.14em] text-maroon transition-colors hover:bg-maroon-pale"
          >
            Schedule a Private Viewing
          </Link>
        </nav>

        <button
          type="button"
          onClick={() => setMobileOpen((v) => !v)}
          aria-expanded={mobileOpen}
          aria-label="Toggle navigation menu"
          className="flex flex-col gap-1.5 md:hidden"
        >
          <span className={`h-px w-6 bg-white transition-transform ${mobileOpen ? "translate-y-2 rotate-45" : ""}`} />
          <span className={`h-px w-6 bg-white transition-opacity ${mobileOpen ? "opacity-0" : ""}`} />
          <span className={`h-px w-6 bg-white transition-transform ${mobileOpen ? "-translate-y-2 -rotate-45" : ""}`} />
        </button>
      </div>

      {mobileOpen && (
        <nav className="flex flex-col gap-1 border-t border-line-dark bg-maroon-deep px-6 pb-6 md:hidden">
          <Link
            href="/"
            onClick={() => setMobileOpen(false)}
            className="border-b border-line-dark py-3 font-heading text-[13px] uppercase tracking-[0.14em] text-white/85"
          >
            Home
          </Link>
          <p className="pt-4 font-heading text-[11px] uppercase tracking-[0.2em] text-maroon-pale">Properties</p>
          {propertyTypes.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setMobileOpen(false)}
              className="py-2 pl-2 font-heading text-sm text-white/80"
            >
              {item.label}
            </Link>
          ))}
          <div className="mt-2 border-t border-line-dark pt-2">
            {navLinks.slice(1).map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="block border-b border-line-dark py-3 font-heading text-[13px] uppercase tracking-[0.14em] text-white/80"
              >
                {link.label}
              </Link>
            ))}
          </div>
          <Link
            href="/contact"
            onClick={() => setMobileOpen(false)}
            className="mt-4 rounded-full bg-white py-3 text-center font-heading text-[13px] uppercase tracking-[0.14em] text-maroon"
          >
            Schedule a Private Viewing
          </Link>
        </nav>
      )}
    </header>
  );
}
