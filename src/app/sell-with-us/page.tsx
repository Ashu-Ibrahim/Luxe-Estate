import SellForm from "@/components/SellForm";

export const metadata = { title: "Sell With Us | Luxe Estate" };

const reasons = [
  {
    title: "Private buyer network",
    body: "Your listing reaches a pre-qualified pool of buyers before it's shown publicly.",
  },
  {
    title: "Professional photography",
    body: "Every consigned property is shot and styled by our in-house photography team.",
  },
  {
    title: "One point of contact",
    body: "A single advisor manages viewings, negotiation, and paperwork from start to close.",
  },
];

export default function SellWithUsPage() {
  return (
    <div className="mx-auto max-w-7xl px-6 py-16 md:px-10">
      <p className="font-heading text-xs uppercase tracking-[0.2em] text-maroon">
        Sell With Us
      </p>
      <h1 className="mt-2 max-w-2xl font-display text-4xl text-ink md:text-5xl">
        List your address with a private consignment.
      </h1>
      <p className="mt-4 max-w-xl text-stone">
        Tell us about the property in three short steps. A consignment
        specialist will follow up to arrange a valuation visit.
      </p>

      <div className="mt-12 grid gap-10 md:grid-cols-[1fr_1.3fr]">
        <div className="space-y-6">
          {reasons.map((r) => (
            <div key={r.title} className="border-t border-line pt-5">
              <h2 className="font-display text-lg text-ink">{r.title}</h2>
              <p className="mt-2 text-sm leading-relaxed text-stone">{r.body}</p>
            </div>
          ))}
        </div>

        <SellForm />
      </div>
    </div>
  );
}
