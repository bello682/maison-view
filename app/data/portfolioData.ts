export interface PortfolioItem {
  id: string;
  title: string;
  category: "interior" | "exterior" | "blueprint";
  subtitle: string;
  location: string;
  year: string;
  description: string;
  coverImage: string;
  blueprintImage?: string;
  specs: { label: string; value: string }[];
}

export const PORTFOLIO_ITEMS: PortfolioItem[] = [
  {
    id: "mv-01",
    title: "Villa Monolith",
    category: "exterior",
    subtitle: "High-Contrast Brutalist Façade",
    location: "Zurich, Switzerland",
    year: "2025",
    description:
      "A monolithic concrete structure designed to harmoniously embed into alpine contours. Utilizes custom matte zinc cladding and floor-to-ceiling glass paneling.",
    coverImage:
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=1200&auto=format&fit=crop",
    blueprintImage:
      "https://images.unsplash.com/photo-1600585152220-90363fe7e115?q=80&w=1200&auto=format&fit=crop",
    specs: [
      { label: "Total Area", value: "850 m²" },
      { label: "Primary Material", value: "Architectural Concrete & Zinc" },
      { label: "Floors", value: "3 Levels" },
    ],
  },
  {
    id: "mv-02",
    title: "Aether Sanctuary",
    category: "interior",
    subtitle: "Minimalist Lounge & Atrium",
    location: "Kyoto, Japan",
    year: "2026",
    description:
      "An interior sanctuary centered around indirect lighting, charred cedar accents (Shou Sugi Ban), and seamless polished terrazzo flooring.",
    coverImage:
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?q=80&w=1200&auto=format&fit=crop",
    specs: [
      {
        label: "Lighting Scheme",
        value: "Dimmable Linear LED & Natural Atrium",
      },
      { label: "Wood Finish", value: "Charred Cedar & Smoked Oak" },
      { label: "Acoustics", value: "Perforated Timber Panels" },
    ],
  },
  {
    id: "mv-03",
    title: "The Horizon Pavilion",
    category: "blueprint",
    subtitle: "Structural CAD & Cantilever Plan",
    location: "Oslo, Norway",
    year: "2026",
    description:
      "Structural floor plans detailing the 14-meter steel truss cantilever system engineered to withstand severe arctic wind vectors.",
    coverImage:
      "https://images.unsplash.com/photo-1503387762-592deb58ef4e?q=80&w=1200&auto=format&fit=crop",
    blueprintImage:
      "https://images.unsplash.com/photo-1503387762-592deb58ef4e?q=80&w=1200&auto=format&fit=crop",
    specs: [
      { label: "Structural Frame", value: "Reinforced Structural Steel" },
      { label: "Max Cantilever", value: "14.2 Meters" },
      { label: "Drawing Ref", value: "CAD-SK-2026-A1" },
    ],
  },
  {
    id: "mv-04",
    title: "Obsidian Residence",
    category: "exterior",
    subtitle: "Dark Matte Glass & Basalt Cladding",
    location: "Reykjavik, Iceland",
    year: "2025",
    description:
      "Dark volcanic basalt stone meets tinted glass panels, creating a reflective volume that mimics surrounding basalt columns.",
    coverImage:
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=80&w=1200&auto=format&fit=crop",
    specs: [
      { label: "Facade", value: "Flamed Basalt & Low-E Glass" },
      { label: "Footprint", value: "620 m²" },
      { label: "Solar Rating", value: "Passive House Standard" },
    ],
  },
  {
    id: "mv-05",
    title: "Kuro Gallery Kitchen",
    category: "interior",
    subtitle: "Monochrome Culinary Space",
    location: "London, UK",
    year: "2026",
    description:
      "Sculptural marble island with seamless handleless cabinetry and hidden architectural light troffers.",
    coverImage:
      "https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?q=80&w=1200&auto=format&fit=crop",
    specs: [
      { label: "Island Stone", value: "Nero Marquina Marble" },
      { label: "Hardware", value: "Integrated Touch-Release" },
    ],
  },
  {
    id: "mv-06",
    title: "NEXUS High-Rise Floor Plan",
    category: "blueprint",
    subtitle: "Core & Circulation Diagram",
    location: "Tokyo, Japan",
    year: "2026",
    description:
      "Detailed architectural schematic showing egress routes, service cores, and double-height sky garden voids.",
    coverImage:
      "https://images.unsplash.com/photo-1513694203232-719a280e022f?q=80&w=1200&auto=format&fit=crop",
    specs: [
      { label: "Scale", value: "1:100" },
      { label: "Occupancy Load", value: "450 Persons / Floor" },
    ],
  },
];
