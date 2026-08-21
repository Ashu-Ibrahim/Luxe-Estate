export type Neighborhood = {
  id: string;
  name: string;
  tagline: string;
  description: string;
  image: string;
  lifestyle: string[];
  avgPrice: string;
};

export const neighborhoods: Neighborhood[] = [
  {
    id: "dha-phase-6",
    name: "DHA Phase 6",
    tagline: "Established canopy streets, five minutes from the golf club",
    description:
      "One of DHA's most mature phases, with wide tree-lined boulevards and some of the city's largest freehold plots.",
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=1200&auto=format&fit=crop",
    lifestyle: ["Golf Club", "International Schools", "Fine Dining"],
    avgPrice: "PKR 14 crore avg.",
  },
  {
    id: "dha-phase-7",
    name: "DHA Phase 7",
    tagline: "Quiet, low-density, and close to the main boulevard",
    description:
      "A newer, low-density phase favoured by families wanting larger plots without sacrificing proximity to the city.",
    image: "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?q=80&w=1200&auto=format&fit=crop",
    lifestyle: ["Parks", "Private Schools", "Boulevard Access"],
    avgPrice: "PKR 9 crore avg.",
  },
  {
    id: "dha-phase-8",
    name: "DHA Phase 8",
    tagline: "Lahore's newest address for contemporary architecture",
    description:
      "Home to some of the city's most architecturally ambitious new builds, close to Broadway commercial strip.",
    image: "https://images.unsplash.com/photo-1600585152220-90363fe7e115?q=80&w=1200&auto=format&fit=crop",
    lifestyle: ["Broadway Commercial", "Cafes", "New Developments"],
    avgPrice: "PKR 6 crore avg.",
  },
  {
    id: "dha-9-town",
    name: "DHA 9 Town",
    tagline: "Gated, resort-style apartment living",
    description:
      "A master-planned enclave built around shared amenities: pools, gyms, and landscaped common areas.",
    image: "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?q=80&w=1200&auto=format&fit=crop",
    lifestyle: ["Shared Pools", "Gated Security", "Community Parks"],
    avgPrice: "PKR 3 crore avg.",
  },
  {
    id: "gulberg",
    name: "Gulberg",
    tagline: "The city's commercial heart, reimagined vertically",
    description:
      "High-rise living above Lahore's most established commercial district, walking distance to MM Alam Road.",
    image: "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?q=80&w=1200&auto=format&fit=crop",
    lifestyle: ["MM Alam Road", "Fine Dining", "Corporate Offices"],
    avgPrice: "PKR 5 lakh/mo. rent avg.",
  },
  {
    id: "dha-phase-4",
    name: "DHA Phase 4",
    tagline: "Central, established, and commercially connected",
    description:
      "A centrally located phase with strong commercial frontage along its main boulevard.",
    image: "https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=1200&auto=format&fit=crop",
    lifestyle: ["Main Boulevard", "Offices", "Established Community"],
    avgPrice: "PKR 3.5 lakh/mo. rent avg.",
  },
];

export type Agent = {
  id: string;
  name: string;
  role: string;
  phone: string;
  email: string;
  bio: string;
  focus: string;
  photo: string;
};

export const agents: Agent[] = [
  {
    id: "ahmed-raza",
    name: "Ahmed Raza",
    role: "Senior Estate Advisor",
    phone: "+92 300 1234567",
    email: "ahmed@luxeestate.example",
    focus: "Residential Sales, DHA Phase 6 & 7",
    bio: "Fifteen years placing families in Lahore's established phases, with a focus on off-market introductions.",
    photo: "https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=600&auto=format&fit=crop",
  },
  {
    id: "sana-malik",
    name: "Sana Malik",
    role: "Estate Advisor",
    phone: "+92 301 2345678",
    email: "sana@luxeestate.example",
    focus: "Rentals & Leasing, Gulberg & Penthouses",
    bio: "Specialises in high-rise and penthouse leasing for relocating executives and diplomatic families.",
    photo: "https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?q=80&w=600&auto=format&fit=crop",
  },
  {
    id: "bilal-ahmed",
    name: "Bilal Ahmed",
    role: "Estate Advisor",
    phone: "+92 302 3456789",
    email: "bilal@luxeestate.example",
    focus: "Commercial & New Developments",
    bio: "Advises investors on commercial frontage and new-build apartment launches across DHA.",
    photo: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=600&auto=format&fit=crop",
  },
];

export function getAgentById(id: string) {
  return agents.find((a) => a.id === id);
}

export type InsightPost = {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  readTime: string;
  date: string;
  image: string;
  body: string[];
};

export const insights: InsightPost[] = [
  {
    slug: "investing-in-dha-2026",
    title: "Investing in DHA Lahore: What Changed in 2026",
    excerpt:
      "A look at how phase-by-phase pricing has shifted this year, and where the comparative value now sits.",
    category: "Market Trends",
    readTime: "6 min read",
    date: "2026-06-02",
    image: "https://images.unsplash.com/photo-1560518883-ce09059eeffa?q=80&w=1200&auto=format&fit=crop",
    body: [
      "Pricing across DHA's established phases has moved unevenly this year, with corner plots and boulevard-facing addresses outperforming interior blocks.",
      "For buyers with a five-year horizon, phases still completing infrastructure tend to offer the widest gap between current price and projected value.",
      "As always, transfer costs and file verification should be budgeted for separately from the headline price.",
    ],
  },
  {
    slug: "architectural-trends-lahore-villas",
    title: "Five Architectural Trends Shaping New Lahore Villas",
    excerpt:
      "From courtyard-first layouts to material choices built for the climate, here's what's defining new construction.",
    category: "Design",
    readTime: "5 min read",
    date: "2026-05-18",
    image: "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?q=80&w=1200&auto=format&fit=crop",
    body: [
      "Courtyard-first layouts are back, giving natural light and cross-ventilation priority over sheer square footage.",
      "Locally sourced stone and brick are increasingly preferred over imported cladding, both for cost and for climate performance.",
      "Home automation is now expected rather than optional, particularly for security and climate control.",
    ],
  },
  {
    slug: "guide-to-property-transfer-costs",
    title: "A Buyer's Guide to Property Transfer Costs in DHA",
    excerpt:
      "Transfer fees, token amounts, and the paperwork sequence explained in plain terms.",
    category: "Investment Guide",
    readTime: "8 min read",
    date: "2026-04-30",
    image: "https://images.unsplash.com/photo-1554224155-6726b3ff858f?q=80&w=1200&auto=format&fit=crop",
    body: [
      "Transfer costs typically include a DHA transfer fee, a token or advance payment protected by an agreement to sell, and applicable government taxes.",
      "Working with an advisor who verifies the file before an offer is made avoids the most common source of delay: incomplete documentation.",
      "Budget an additional buffer beyond the headline price to cover these costs comfortably.",
    ],
  },
  {
    slug: "renting-vs-buying-executive-housing",
    title: "Renting vs. Buying for Relocating Executives",
    excerpt:
      "A practical breakdown for families weighing a two-year posting against a longer-term move.",
    category: "Market Trends",
    readTime: "5 min read",
    date: "2026-03-22",
    image: "https://images.unsplash.com/photo-1613977257363-707ba9348227?q=80&w=1200&auto=format&fit=crop",
    body: [
      "For postings under three years, leasing a furnished penthouse or villa is usually the lower-friction option, with maintenance and utilities often bundled into the agreement.",
      "Buyers with a longer horizon typically recover transfer costs within four to six years, depending on the phase and category chosen.",
      "Either way, a written inventory and condition report at move-in protects both sides at the end of the term.",
    ],
  },
  {
    slug: "staging-a-villa-for-sale",
    title: "How We Stage a Villa Before Photography Day",
    excerpt:
      "The walkthrough checklist our team runs before any listing goes live.",
    category: "Design",
    readTime: "4 min read",
    date: "2026-02-14",
    image: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?q=80&w=1200&auto=format&fit=crop",
    body: [
      "Every room is cleared of personal items and excess furniture before the photographer arrives, since buyers respond better to space than to decor.",
      "Natural light is prioritised over overhead lighting wherever possible, which means most shoots happen in the two hours after sunrise.",
      "A final walkthrough checks sightlines from the main entrance, since that first impression sets the tone for the rest of the viewing.",
    ],
  },
];

export function getInsightBySlug(slug: string) {
  return insights.find((i) => i.slug === slug);
}
