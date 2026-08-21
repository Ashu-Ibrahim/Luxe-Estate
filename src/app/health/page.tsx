import { headers } from "next/headers";

export const metadata = { title: "System Status | Luxe Estate" };
export const dynamic = "force-dynamic";

type HealthData = {
  status: string;
  timestamp: string;
  environment: string;
  region: string;
  listingsIndexed: number;
};

async function getHealth(): Promise<HealthData | null> {
  try {
    const h = await headers();
    const host = h.get("host");
    const protocol = host?.startsWith("localhost") ? "http" : "https";
    const res = await fetch(`${protocol}://${host}/api/health`, {
      cache: "no-store",
    });
    if (!res.ok) return null;
    return res.json();
  } catch {
    return null;
  }
}

export default async function HealthPage() {
  const data = await getHealth();

  return (
    <div className="mx-auto max-w-3xl px-6 py-16 md:px-10">
      <p className="font-heading text-xs uppercase tracking-[0.2em] text-maroon">
        Diagnostics
      </p>
      <h1 className="mt-2 font-display text-4xl text-ink">System Status</h1>
      <p className="mt-3 text-stone">
        Live data fetched server-side from{" "}
        <code className="rounded-md bg-paper px-1.5 py-0.5 font-heading text-sm text-maroon">
          /api/health
        </code>{" "}
        on every request.
      </p>

      {data ? (
        <div className="mt-10 overflow-hidden rounded-2xl border border-line bg-paper">
          <div className="flex items-center gap-3 border-b border-line px-6 py-4">
            <span className="h-2.5 w-2.5 rounded-full bg-maroon ring-4 ring-maroon/20" />
            <span className="font-heading text-sm uppercase tracking-[0.16em] text-ink">
              {data.status}
            </span>
          </div>
          <dl className="divide-y divide-line font-heading text-sm">
            <Row label="Checked At" value={new Date(data.timestamp).toLocaleString()} />
            <Row label="Environment" value={data.environment} />
            <Row label="Region" value={data.region} />
            <Row label="Listings Indexed" value={String(data.listingsIndexed)} />
          </dl>
        </div>
      ) : (
        <div className="mt-10 rounded-2xl border border-line bg-paper p-8">
          <p className="font-heading text-sm uppercase tracking-[0.16em] text-stone">
            Unable to reach the health endpoint
          </p>
        </div>
      )}
    </div>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between px-6 py-4">
      <dt className="text-stone">{label}</dt>
      <dd className="text-ink">{value}</dd>
    </div>
  );
}
