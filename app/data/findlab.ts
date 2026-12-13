export type ListingKind = "lab" | "expedition";

export interface LabListing {
  id: string;
  kind: ListingKind;
  category: string;
  title: string;
  capacityLabel: string;
  capacityIcon: string;
  availabilityLabel: string;
  rateLabel: string;
  leadRole: string;
  imageAlt: string;
  imgSrc: string;
}

export interface ResearcherSlot {
  id: string;
  label: string;
  discipline: string;
  initials: string;
}

export const FEATURE_HIGHLIGHTS = [
  {
    id: "calibrated-lab-suites",
    icon: "circle",
    title: "Calibrated Lab Suites",
    description:
      "Book BSL-1 and BSL-2 benches pre-equipped with PCR cyclers, mass spectrometers, and ISO-certified clean hoods.",
    ctaLabel: "Browse Wet Labs",
    href: "#expeditions",
  },
  {
    id: "field-expeditions",
    icon: "terrain",
    title: "Vetted Field Expeditions",
    description:
      "Join canopy, alpine, and coastal sampling transects with permits, satellite comms, and local guides coordinated.",
    ctaLabel: "View Transect Permits",
    href: "#expeditions",
  },
  {
    id: "live-telemetry",
    icon: "sensors",
    title: "Cold-Chain Telemetry",
    description:
      "Track sample handoffs from remote collection sites directly into partner sequencing facilities.",
    ctaLabel: "Review Chain Protocol",
    href: "#lead-cta",
  },
] as const;

export const LAB_LISTINGS: LabListing[] = [
  {
    id: "canopy-genomics",
    kind: "lab",
    category: "Genomics Lab",
    title: "Canopy Genomics & PCR Suite",
    capacityLabel: "[REAL DATA] Benches",
    capacityIcon: "/figma/d618d7845c6ef9b3.svg",
    availabilityLabel: "BSL-2 Cleared",
    rateLabel: "$200 / day",
    leadRole: "Microbial Ecology Lead",
    imageAlt: "Molecular biology and PCR laboratory bench",
    imgSrc: "https://lh3.googleusercontent.com/aida/ALJJyrA8ez1DJA7aC3By2-rf-_vpKYBpWu17xNTGlf4cINa5TB0_2xdan99JL7Sx34CcECEHaiNEzV9VtbdHNarjhbyRaNqwMKdX5LK398hzc5Ifx6_3ZLrLCVnt_EHudG0ARxNk3EG7cPzbke7gullfXKn3OOYVDWNeVe1sJQj541WVzK54hzA4DZsls_J3aLHpHzOkMlRZUJKYqr28IbgA_HLH5moWbkO4kYjRKdWV2bjEvO2ytmuk"
  },
  {
    id: "olympic-rainforest",
    kind: "expedition",
    category: "Field Expedition",
    title: "Olympic Rainforest Transect",
    capacityLabel: "[REAL DATA] Days",
    capacityIcon: "/figma/188cac34ea27274e.svg",
    availabilityLabel: "Permit Active",
    rateLabel: "$120 / slot",
    leadRole: "Field Botany Lead",
    imageAlt: "Field researchers deploying sensors in misty temperate rainforest",
    imgSrc: "https://lh3.googleusercontent.com/aida/ALJJyrAXvqblqY-IpPkVToIFia9poI_mGM9dqiBfNlDdJJOT_a7UfE3O5Ph1VgVpasMZiDc8H2Yo02yGF8hetqn097mmStPaFREEX43CGWnJV_mADTe2s1eei_CdJsdWbijyscaqQ4K4FGk4cEOQoYfK2EmHZw8Nld1hMTYtwo0IBrgtvTW6hMj0K5uGE0cDoREpSH9Grhm_H3v2NkAftg8ZnoGT3lD4xV1WSfY-_WSx9NeZGgBWACzx-Vuvlc63"
  },
  {
    id: "hydrology-spectrometry",
    kind: "lab",
    category: "Spectroscopy",
    title: "Hydrology & Spectrometry Bay",
    capacityLabel: "[REAL DATA] Stations",
    capacityIcon: "/figma/d618d7845c6ef9b3.svg",
    availabilityLabel: "ISO Calibrated",
    rateLabel: "$500 / day",
    leadRole: "Atmospheric Lead",
    imageAlt: "Analytical chemistry and water quality spectroscopy laboratory",
    imgSrc: "https://lh3.googleusercontent.com/aida/ALJJyrAe_ABxuc37csmLxvcYB0Z7UEt8TITnupKDoEV840ATuMJmwP1h7iyKfd7OG3zEgjoGBp8yzIBytHxj_ECoCfDCXVwtYb42McyK3kk-wMgpyj9OIwJOqGI3QV6fzT4zaHKM4X0aKY9nYpWEQVS1wQ-C0yIy-RqldqK2yfY3l0_CiOv8-bzlJNa3_6XCch3tAItXQ27CGgh7x7W_eMUVntyzE5FcUJJ71Bphust9QtdOc3X3HtNjATxgdF-6",
  },
  {
    id: "cascade-alpine",
    kind: "expedition",
    category: "Alpine Survey",
    title: "Cascade Alpine Soil Survey",
    capacityLabel: "[REAL DATA] Days",
    capacityIcon: "/figma/188cac34ea27274e.svg",
    availabilityLabel: "Cold-Chain Ready",
    rateLabel: "$300 / slot",
    leadRole: "Wetland Biology Lead",
    imageAlt: "Alpine climate research team collecting soil samples on mountain ridge",
    imgSrc: "https://lh3.googleusercontent.com/aida/ALJJyrDBr35TUrDhuPynhjx---BC8FUnIWw5kt008VKmBBcuQXa2GqwrmtUBJvMzKgxYCa04AR_7n29TXiUQNduXQ84t0bIm9zRaIiXBUOFhjC-lNhOi9KdwOuppjDgoH8AUbmWEr9LYok9Ut5UmKvfofisUpZ3ZF-1K3fngNFtmHkQ0rBZs2jrH2TwfzNhtNxNfvChNNlSi10qKjxbpTmgiEvtqIFdNeWQ0w4VeNNYXl5f7gRkjrmnTTY3KmNPpog"
  },
  {
    id: "botanical-chamber",
    kind: "lab",
    category: "Botanical Lab",
    title: "Controlled Climate Botanical Chamber",
    capacityLabel: "[REAL DATA] Chambers",
    capacityIcon: "/figma/d618d7845c6ef9b3.svg",
    availabilityLabel: "Climate Controlled",
    rateLabel: "$100 / day",
    leadRole: "Field Botany Lead",
    imageAlt: "Indoor botanical climate chamber with green plant specimens",
    imgSrc: "https://lh3.googleusercontent.com/aida/ALJJyrCLOjIWEnbpv9gPQsQIHcaiAEADGTBK3Yd3aJLsK5D9Dpcouw1VTum7tEL8bgywa-8QjHk9swe_v3ZuzcqYy4swFbCiNKuz6fHn7JYlM6DC_PN6ltpPjS0jTzobIBgextt0f7BVoIoyADaQXKnc-SRk3ITd_Sr6lsMK9ZKMADBAdm5mJc3rsU-ym-MPCFcvWM6UW93ljkJpdbA6lXVH7Z_Yjt6LbVdtUjJpcR-BfWAmmhRoZRwmELfX"
  },
  {
    id: "estuary-wetland",
    kind: "expedition",
    category: "Wetland Survey",
    title: "Estuary & Wetland Biodiversity Skiff",
    capacityLabel: "$420/ Days",
    capacityIcon: "/figma/188cac34ea27274e.svg",
    availabilityLabel: "Skiff Equipped",
    rateLabel: "[REAL DATA] / slot",
    leadRole: "Wetland Biology Lead",
    imageAlt: "Coastal wetland biodiversity survey team taking water samples",
    imgSrc: "https://lh3.googleusercontent.com/aida/ALJJyrAmRbpD7Nu29XL9XRXlSj2y8oeJSnwM0ePECkIzeEC7yhV3QAxqK14AOJYVEuVCBacZ-UKgK_A2ftflHEDL0wXwL4rdgeo5hSMpKsTNcfKLf5dXGlBU95hqE2-_jUjMsTsskin7cwAuOH2SsGsr9Wx4HkYG0pDS3rCqaLZcHlAIaGyEDzmS5l-3mcdohem1lWj4H_VAeDyOgJWZKhw1dNfjTiRUcqc-jS5TCtpRsYg8VekqvXb7O-Mxc7qn00w"
  },
];

export const RESEARCHER_SLOTS: ResearcherSlot[] = [
  {
    id: "lead-microbial",
    label: "[REAL DATA] Lead Researcher",
    discipline: "Microbial Ecology",
    initials: "ME",
  },
  {
    id: "lead-botany",
    label: "[REAL DATA] Lead Researcher",
    discipline: "Field Botany",
    initials: "FB",
  },
  {
    id: "lead-atmospheric",
    label: "[REAL DATA] Lead Researcher",
    discipline: "Atmospheric Science",
    initials: "AS",
  },
  {
    id: "lead-wetland",
    label: "[REAL DATA] Lead Researcher",
    discipline: "Wetland Biology",
    initials: "WB",
  },
];
