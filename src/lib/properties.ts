export type Property = {
  id: string;
  ref: string;
  title: string;
  tagline: string;
  area: string;
  neighborhoodId: string;
  city: string;
  status: "For Sale" | "For Rent";
  price: string;
  size: string;
  beds: number;
  baths: number;
  category: "Apartment" | "Villa" | "Penthouse" | "Commercial" | "Plot";
  featured?: boolean;
  image: string;
  gallery: string[];
  description: string;
  amenities: string[];
  agentId: string;
};

export const properties: Property[] = [
  {
    id: "obsidian-villa-phase-6",
    ref: "LE-0142",
    title: "The Obsidian Villa",
    tagline: "A commanding hilltop residence built for entertaining",
    area: "DHA Phase 6",
    neighborhoodId: "dha-phase-6",
    city: "Lahore",
    status: "For Sale",
    price: "PKR 26.5 crore",
    size: "6,500 sq. ft.",
    beds: 6,
    baths: 7,
    category: "Villa",
    featured: true,
    image:
      "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?q=80&w=1600&auto=format&fit=crop",
    gallery: [
      "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?q=80&w=1920&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=80&w=1200&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=1200&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?q=80&w=1200&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1600566752355-35792bedcfea?q=80&w=1200&auto=format&fit=crop",
    ],
    description:
      "A double-height residence set on an elevated corner plot, with a private courtyard, home theatre, and a rooftop terrace built for entertaining. Every material was sourced for permanence: book-matched marble, brushed brass hardware, and site-built joinery throughout.",
    amenities: ["Infinity Pool", "Home Cinema", "Smart Home Tech", "Wine Cellar", "24/7 Concierge", "Private Gym"],
    agentId: "ahmed-raza",
  },
  {
    id: "spanish-bungalow-phase-7",
    ref: "LE-0138",
    title: "Casa del Sol",
    tagline: "Spanish-inspired arches around a private inner garden",
    area: "DHA Phase 7",
    neighborhoodId: "dha-phase-7",
    city: "Lahore",
    status: "For Sale",
    price: "PKR 10 crore",
    size: "5,800 sq. ft.",
    beds: 5,
    baths: 6,
    category: "Villa",
    featured: true,
    image:
      "https://images.unsplash.com/photo-1613977257363-707ba9348227?q=80&w=1600&auto=format&fit=crop",
    gallery: [
      "https://images.unsplash.com/photo-1613977257363-707ba9348227?q=80&w=1920&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?q=80&w=1200&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?q=80&w=1200&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?q=80&w=1200&auto=format&fit=crop",
    ],
    description:
      "Spanish-inspired architecture with arched colonnades, a landscaped inner garden, and a five-bedroom layout designed for multi-generational living.",
    amenities: ["Private Garden", "Home Cinema", "Smart Home Tech", "Staff Quarters", "Covered Parking"],
    agentId: "sana-malik",
  },
  {
    id: "furnished-bungalow-phase-6",
    ref: "LE-0121",
    title: "The Ivory House",
    tagline: "Fully furnished, move-in ready with imported fittings",
    area: "DHA Phase 6",
    neighborhoodId: "dha-phase-6",
    city: "Lahore",
    status: "For Sale",
    price: "PKR 16.1 crore",
    size: "5,200 sq. ft.",
    beds: 5,
    baths: 6,
    category: "Villa",
    image:
      "https://images.unsplash.com/photo-1580587771525-78b9dba3b914?q=80&w=1600&auto=format&fit=crop",
    gallery: [
      "https://images.unsplash.com/photo-1580587771525-78b9dba3b914?q=80&w=1920&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?q=80&w=1200&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1600566752355-35792bedcfea?q=80&w=1200&auto=format&fit=crop",
    ],
    description:
      "Move-in ready and fully furnished, with imported fittings throughout and a dedicated staff wing to the rear of the plot.",
    amenities: ["Furnished Interiors", "Smart Home Tech", "Staff Quarters", "Covered Parking"],
    agentId: "ahmed-raza",
  },
  {
    id: "corner-residence-phase-8",
    ref: "LE-0155",
    title: "Meridian Corner Residence",
    tagline: "Clean modern lines on a double-facing corner plot",
    area: "DHA Phase 8",
    neighborhoodId: "dha-phase-8",
    city: "Lahore",
    status: "For Sale",
    price: "PKR 6.5 crore",
    size: "3,600 sq. ft.",
    beds: 4,
    baths: 5,
    category: "Villa",
    featured: true,
    image:
      "https://images.unsplash.com/photo-1568605114967-8130f3a36994?q=80&w=1600&auto=format&fit=crop",
    gallery: [
      "https://images.unsplash.com/photo-1568605114967-8130f3a36994?q=80&w=1920&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?q=80&w=1200&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1600585152220-90363fe7e115?q=80&w=1200&auto=format&fit=crop",
    ],
    description:
      "A double-facing corner plot near the main boulevard, finished with clean modern lines and a naturally lit central atrium.",
    amenities: ["Smart Home Tech", "Covered Parking", "Home Office", "Landscaped Garden"],
    agentId: "bilal-ahmed",
  },
  {
    id: "penthouse-gulberg",
    ref: "LE-0119",
    title: "Skyline Penthouse",
    tagline: "Full-floor living above the Gulberg skyline",
    area: "Gulberg",
    neighborhoodId: "gulberg",
    city: "Lahore",
    status: "For Rent",
    price: "PKR 4.5 lakh / month",
    size: "4,200 sq. ft.",
    beds: 3,
    baths: 4,
    category: "Penthouse",
    featured: true,
    image:
      "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?q=80&w=1600&auto=format&fit=crop",
    gallery: [
      "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?q=80&w=1920&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1600607688969-a5bfcd646154?q=80&w=1200&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1600566752734-2a0cd53b839d?q=80&w=1200&auto=format&fit=crop",
    ],
    description:
      "Full-floor penthouse with wraparound glazing over the Gulberg skyline, private lift access, and a wraparound terrace.",
    amenities: ["Private Lift", "Wraparound Terrace", "Smart Home Tech", "Concierge Desk"],
    agentId: "sana-malik",
  },
  {
    id: "riverside-apartment-dha-9",
    ref: "LE-0164",
    title: "Riverside Residences, DHA 9 Town",
    tagline: "Contemporary apartment living with resort-style amenities",
    area: "DHA 9 Town",
    neighborhoodId: "dha-9-town",
    city: "Lahore",
    status: "For Sale",
    price: "PKR 3.1 crore",
    size: "2,100 sq. ft.",
    beds: 3,
    baths: 3,
    category: "Apartment",
    image:
      "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?q=80&w=1600&auto=format&fit=crop",
    gallery: [
      "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?q=80&w=1920&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1493809842364-78817add7ffb?q=80&w=1200&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?q=80&w=1200&auto=format&fit=crop",
    ],
    description:
      "A contemporary three-bedroom apartment within a gated community offering resort-style shared amenities and round-the-clock security.",
    amenities: ["Shared Pool", "Gym Access", "24/7 Security", "Covered Parking"],
    agentId: "bilal-ahmed",
  },
  {
    id: "boulevard-offices-phase-4",
    ref: "LE-0161",
    title: "Boulevard Office Suites",
    tagline: "Ground-plus-two commercial building on the main boulevard",
    area: "DHA Phase 4",
    neighborhoodId: "dha-phase-4",
    city: "Lahore",
    status: "For Rent",
    price: "PKR 3.2 lakh / month",
    size: "3,600 sq. ft.",
    beds: 0,
    baths: 3,
    category: "Commercial",
    image:
      "https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=1600&auto=format&fit=crop",
    gallery: [
      "https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=1920&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1497366811353-6870744d04b2?q=80&w=1200&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1497366754035-f200968a6e72?q=80&w=1200&auto=format&fit=crop",
    ],
    description:
      "Ground-plus-two commercial building fronting the main boulevard, fitted out with independent utility meters per floor.",
    amenities: ["Independent Utility Meters", "Covered Parking", "24/7 Security"],
    agentId: "bilal-ahmed",
  },
];

export function getPropertyById(id: string) {
  return properties.find((p) => p.id === id);
}
