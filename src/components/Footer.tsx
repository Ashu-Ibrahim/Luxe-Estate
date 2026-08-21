import Link from "next/link";
import { MapPin, Phone, Mail } from "lucide-react";

function InstagramIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" {...props}>
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.2" cy="6.8" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}

function LinkedInIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" {...props}>
      <rect x="3" y="3" width="18" height="18" rx="3" />
      <line x1="7.5" y1="10" x2="7.5" y2="17" />
      <circle cx="7.5" cy="6.8" r="0.9" fill="currentColor" stroke="none" />
      <path d="M11.5 17v-4.2c0-1.5 1-2.3 2.2-2.3 1.2 0 2 .8 2 2.3V17" />
      <line x1="11.5" y1="10" x2="11.5" y2="17" />
    </svg>
  );
}

function YoutubeIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" {...props}>
      <rect x="2.5" y="6" width="19" height="12" rx="4" />
      <path d="M10.5 9.8v4.4l4-2.2-4-2.2Z" fill="currentColor" stroke="none" />
    </svg>
  );
}

const explore = [
  { href: "/listings", label: "All Listings" },
  { href: "/listings?status=For+Sale", label: "Off-Plan Projects" },
  { href: "/listings?status=For+Rent", label: "For Rent" },
  { href: "/neighborhoods", label: "Neighborhood Guide" },
  { href: "/sell-with-us", label: "Sell With Us" },
];

const company = [
  { href: "/agents", label: "Our Team" },
  { href: "/about", label: "Our Story" },
  { href: "/insights", label: "Press & Media" },
  { href: "/health", label: "System Status" },
];

const social = [
  { label: "Instagram", href: "https://instagram.com", Icon: InstagramIcon },
  { label: "LinkedIn", href: "https://linkedin.com", Icon: LinkedInIcon },
  { label: "YouTube", href: "https://youtube.com", Icon: YoutubeIcon },
];

const officeAddress = "12-C, Main Boulevard, DHA Phase 5, Lahore, Pakistan";
const directionsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(officeAddress)}`;

export default function Footer() {
  return (
    <footer className="bg-charcoal text-white">
      <div className="mx-auto max-w-7xl px-6 py-16 md:px-10 md:py-20">
        <div className="grid gap-12 md:grid-cols-4">
          <div>
            <p className="font-display text-2xl text-white">
              Luxe<span className="text-maroon-pale italic"> Estate</span>
            </p>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-white/50">
              A private estate house representing Lahore&apos;s most
              distinguished addresses since 1985.
            </p>
            <div className="mt-6 flex gap-3">
              {social.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  aria-label={s.label}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-line-dark text-white/60 transition-colors hover:border-maroon-pale hover:text-maroon-pale"
                >
                  <s.Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          <div>
            <p className="font-heading text-[11px] uppercase tracking-[0.2em] text-maroon-pale">
              Explore
            </p>
            <ul className="mt-4 space-y-2.5 text-sm text-white/70">
              {explore.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="hover:text-white">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="font-heading text-[11px] uppercase tracking-[0.2em] text-maroon-pale">
              Company
            </p>
            <ul className="mt-4 space-y-2.5 text-sm text-white/70">
              {company.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="hover:text-white">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="font-heading text-[11px] uppercase tracking-[0.2em] text-maroon-pale">
              Contact
            </p>
            <address className="mt-4 space-y-2.5 text-sm not-italic text-white/70">
              <a
                href={directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-start gap-2 hover:text-white"
              >
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-maroon-pale" />
                <span>
                  {officeAddress}
                  <span className="block font-heading text-[11px] uppercase tracking-[0.14em] text-maroon-pale group-hover:text-white">
                    Get Directions &rarr;
                  </span>
                </span>
              </a>
              <a href="tel:+924211112121" className="flex items-center gap-2 pt-2 hover:text-white">
                <Phone className="h-4 w-4 shrink-0 text-maroon-pale" />
                Private Desk: 042 111 121 21
              </a>
              <a href="mailto:concierge@luxeestate.example" className="flex items-center gap-2 hover:text-white">
                <Mail className="h-4 w-4 shrink-0 text-maroon-pale" />
                concierge@luxeestate.example
              </a>
            </address>
          </div>
        </div>

        <div className="mt-16 flex flex-col gap-2 border-t border-line-dark pt-6 text-xs text-white/40 md:flex-row md:items-center md:justify-between">
          <p>© {new Date().getFullYear()} Luxe Estate. All rights reserved.</p>
          <p>Built for demonstration purposes.</p>
        </div>
      </div>
    </footer>
  );
}
