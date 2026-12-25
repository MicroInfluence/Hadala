export type ServiceSlug =
  | "vehicle-solutions"
  | "general-consultancies"
  | "general-contracts";

export interface ServiceDefinition {
  slug: ServiceSlug;
  number: string;
  title: string;
  shortTitle: string;
  tagline: string;
  summary: string;
  description: string;
  heroImage: string;
  capabilities: string[];
  deliverables: string[];
  qualityStandards: string[];
  typicalClients: string[];
  relatedProjectId: string;
}

export const SERVICES: ServiceDefinition[] = [
  {
    slug: "vehicle-solutions",
    number: "01",
    title: "Comprehensive Vehicle Solutions",
    shortTitle: "Vehicle Solutions",
    tagline: "Single executive vehicles to full institutional and security fleets.",
    summary:
      "Procurement, inspection, and nationwide delivery of SUVs, 4x4 pickups, Hiace vans, and agency fleets.",
    description:
      "Hadala Nig Ltd manages vehicle supply for government agencies, security institutions, and private organizations. From single executive units to multi-vehicle fleets, we handle specification matching, verified sourcing, pre-delivery inspection, accessories, documentation, and formal handover.",
    heroImage: "/images/gallery/hala-photo-car.png",
    capabilities: [
      "Institutional and security fleet supply (SUVs and 4x4 pickups)",
      "Commuter vans including Toyota Hiace fleets",
      "Single executive and corporate pool vehicles",
      "Pre-delivery mechanical and chassis verification",
      "Fleet outfitting and safety accessories",
      "Nationwide delivery and agency handover",
    ],
    deliverables: [
      "Verified dealer sourcing dossier",
      "VIN-traceable inspection checklist",
      "Statutory and registration documentation",
      "Formal acceptance and handover protocol",
    ],
    qualityStandards: [
      "Traceable vehicle provenance and chassis checks",
      "Multi-point safety inspection prior to dispatch",
      "Strict compliance with tender specifications",
    ],
    typicalClients: [
      "Security and Law Enforcement Agencies",
      "Federal and State MDAs",
      "Development Agencies and NGOs",
      "Corporate Fleets",
    ],
    relatedProjectId: "npf-fleet-delivery",
  },
  {
    slug: "general-consultancies",
    number: "02",
    title: "General Consultancies",
    shortTitle: "General Consultancies",
    tagline: "Strategy, institutional advisory, and capacity building.",
    summary:
      "Tailored business strategies, operational advisory, and structured capacity-building workshops.",
    description:
      "We advise multilateral bodies, public institutions, and growing businesses on strategy and operations. Our practice delivers practical roadmaps, capacity-building workshops, executive facilitation, and performance reviews.",
    heroImage: "/images/services/general-consultancies.jpg",
    capabilities: [
      "Corporate strategy and operational advisory",
      "Capacity-building workshops and facilitation",
      "Procurement planning and tender support",
      "Program design and stakeholder coordination",
      "Growth diagnostics and readiness reviews",
      "Close-out and evaluation reporting",
    ],
    deliverables: [
      "Strategic diagnostic reports",
      "Workshop curricula and delegate materials",
      "Implementation roadmaps and milestones",
      "Executive evaluation briefings",
    ],
    qualityStandards: [
      "Evidence-based advisory grounded in field data",
      "Experienced facilitators for institutional sessions",
      "Strict confidentiality and conflict-free counsel",
    ],
    typicalClients: [
      "Multilateral Development Agencies",
      "Government Commissions and Policy Units",
      "Private Enterprises",
      "Project Implementation Units",
    ],
    relatedProjectId: "auda-nepad-workshops",
  },
  {
    slug: "general-contracts",
    number: "03",
    title: "General Contracting Services",
    shortTitle: "General Contracts",
    tagline: "On-schedule execution across infrastructure and supply.",
    summary:
      "Turnkey delivery of motorized borehole water facilities, public works, and institutional supplies.",
    description:
      "Hadala Nig Ltd acts as a single-point prime contractor mobilizing technical teams, materials, and supervision for capital and supply contracts. We enforce disciplined scheduling, site safety, and clean close-out documentation from start to commissioning.",
    heroImage: "/images/services/general-contracts.jpg",
    capabilities: [
      "Motorized and solar borehole water facilities",
      "Community and public infrastructure works",
      "General procurement and multi-lot supplies",
      "Site mobilization and subcontractor oversight",
      "Schedule tracking and progress reporting",
      "Testing, commissioning, and handover",
    ],
    deliverables: [
      "Execution schedule and mobilization plan",
      "Technical compliance and inspection logs",
      "Photographic milestone records",
      "Completion package and maintenance guide",
    ],
    qualityStandards: [
      "Adherence to BOQ, drawings, and site codes",
      "Vetted materials and supervised installation",
      "Safe operations protecting crews and communities",
    ],
    typicalClients: [
      "Development Agencies and Commissions",
      "Federal and State Institutions",
      "Community Infrastructure Programs",
      "Commercial Developers",
    ],
    relatedProjectId: "bcda-borehole-edo",
  },
];

export function getServiceBySlug(slug: string): ServiceDefinition | undefined {
  return SERVICES.find((s) => s.slug === slug);
}

export function getServiceTitle(slug: string): string {
  return getServiceBySlug(slug)?.title ?? "General Inquiry";
}
