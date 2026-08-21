import ContactForm from "@/components/ContactForm";
import { MapPin } from "lucide-react";

export const metadata = { title: "Contact | Luxe Estate" };

const offices = [
  { label: "Owner Contact", name: "M. Yousaf Shafi", phone: "+92 300 8416888" },
  { label: "Sales & Purchase", name: "Ahmed Raza", phone: "+92 300 1234567" },
  { label: "Rentals", name: "Sana Malik", phone: "+92 301 2345678" },
];

const officeAddress = "12-C, Main Boulevard, DHA Phase 5, Lahore, Pakistan";
const mapEmbedUrl = `https://www.google.com/maps?q=${encodeURIComponent(officeAddress)}&output=embed`;
const directionsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(officeAddress)}`;

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-7xl px-6 py-16 md:px-10">
      <p className="font-heading text-xs uppercase tracking-[0.2em] text-maroon">Contact</p>
      <h1 className="mt-2 max-w-2xl font-display text-4xl text-ink md:text-5xl">
        Let&apos;s talk about your next address.
      </h1>

      <div className="mt-12 grid gap-12 md:grid-cols-[1.2fr_1fr]">
        <div className="rounded-2xl border border-line bg-paper p-8">
          <ContactForm />
        </div>

        <div className="space-y-6">
          <div className="overflow-hidden rounded-2xl border border-line">
            <iframe
              src={mapEmbedUrl}
              title="Luxe Estate office location"
              width="100%"
              height="220"
              style={{ border: 0 }}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
            <div className="bg-paper p-6">
              <p className="font-heading text-xs uppercase tracking-[0.2em] text-maroon">
                Visit the Office
              </p>
              <p className="mt-3 text-sm leading-relaxed text-stone">{officeAddress}</p>
              <p className="mt-2 text-sm text-stone">Mon &ndash; Sat, 9am to 6pm</p>
              <a
                href={directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex items-center gap-1.5 font-heading text-xs uppercase tracking-[0.16em] text-maroon hover:text-ink"
              >
                <MapPin className="h-3.5 w-3.5" />
                Get Directions
              </a>
            </div>
          </div>

          <div className="space-y-5">
            {offices.map((o) => (
              <div key={o.label} className="border-t border-line pt-4">
                <p className="font-heading text-[11px] uppercase tracking-[0.16em] text-stone">
                  {o.label}
                </p>
                <p className="mt-1 font-display text-lg text-ink">{o.name}</p>
                <a href={`tel:${o.phone}`} className="text-sm text-maroon hover:text-ink">
                  {o.phone}
                </a>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
