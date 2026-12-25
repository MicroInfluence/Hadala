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
    tagline: "Single-unit executive supply to full institutional and security fleets.",
    summary:
      "Procurement, customization, and nationwide delivery of dependable SUVs, 4x4 utility pickups, and institutional fleet vehicles backed by transparent sourcing.",
    description:
      "Hadala Nig Ltd delivers end-to-end automobile supply tailored to government agencies, security institutions, development organizations, and private enterprises. From single executive vehicles to multi-unit operational fleets, we manage specification alignment, verified OEM sourcing, pre-delivery inspection, fleet accessories, documentation, and scheduled handover.",
    heroImage: "/images/services/vehicle-solutions.jpg",
    capabilities: [
      "Institutional & security fleet procurement (SUVs & 4x4 Hilux utility vehicles)",
      "Single executive and corporate pool vehicle sourcing",
      "Specification matching for terrain, operational duty, and agency standards",
      "Pre-delivery mechanical, chassis, and documentation verification",
      "Fleet outfitting coordination (communications, utility, and safety kits)",
      "Scheduled nationwide delivery and formal handover logistics",
    ],
    deliverables: [
      "Verified OEM/authorized dealer sourcing dossier",
      "VIN-traceable inspection and compliance checklist",
      "Customs, registration, and statutory handover documentation",
      "Formal agency acceptance and commissioning protocol",
    ],
    qualityStandards: [
      "100% traceable vehicle provenance and chassis verification",
      "Multi-point pre-delivery safety and mechanical audit prior to dispatch",
      "Strict alignment with public procurement tender specifications",
    ],
    typicalClients: [
      "Security & Law Enforcement Agencies",
      "Federal & State Ministries, Departments & Agencies (MDAs)",
      "Development Agencies & NGOs",
      "Private Corporate Fleets",
    ],
    relatedProjectId: "npf-fleet-delivery",
  },
  {
    slug: "general-consultancies",
    number: "02",
    title: "General Consultancies",
    shortTitle: "General Consultancies",
    tagline: "Industry-specific strategy, institutional advisory, and capacity building.",
    summary:
      "Seasoned consultants delivering tailored business strategies, operational improvement frameworks, and structured capacity-building workshops.",
    description:
      "We partner with multilateral bodies, public institutions, and growing enterprises to solve complex operational and strategic challenges. Our consultancy practice pairs sector-specific expertise with practical implementation roadmaps—including accredited capacity-building workshops, executive facilitation, stakeholder alignment, and measurable institutional performance reviews.",
    heroImage: "/images/services/general-consultancies.jpg",
    capabilities: [
      "Tailored corporate strategy and operational restructuring advisory",
      "Institutional capacity-building workshops and executive facilitation",
      "Procurement planning, vendor evaluation, and tender documentation support",
      "Program design, stakeholder coordination, and monitoring frameworks",
      "Business growth diagnostics and market readiness assessments",
      "Post-intervention reporting and impact documentation",
    ],
    deliverables: [
      "Structured diagnostic and strategic recommendation reports",
      "Workshop curricula, facilitation packs, and delegate materials",
      "Implementation roadmaps with clear milestones and KPIs",
      "Executive close-out and evaluation briefings",
    ],
    qualityStandards: [
      "Evidence-based advisory grounded in verified field and market data",
      "Experienced subject-matter facilitators for institutional sessions",
      "Strict client confidentiality and ethical conflict-free counsel",
    ],
    typicalClients: [
      "Multilateral & Regional Development Agencies",
      "Government Commissions & Policy Units",
      "Medium & Large Private Enterprises",
      "Industry Associations & Project Implementation Units",
    ],
    relatedProjectId: "auda-nepad-workshops",
  },
  {
    slug: "general-contracts",
    number: "03",
    title: "General Contracting Services",
    shortTitle: "General Contracts",
    tagline: "Disciplined, on-schedule execution across infrastructure and general supply.",
    summary:
      "End-to-end management and delivery of project-based and long-term contracts—from motorized borehole water facilities to multi-sector institutional supplies.",
    description:
      "Hadala Nig Ltd operates as a single-point prime contractor capable of mobilizing technical teams, materials, and field supervision to execute capital and supply contracts reliably. Whether delivering critical community water infrastructure such as motorized boreholes or fulfilling multi-lot institutional procurement mandates, we enforce disciplined schedule control, site safety, and transparent close-out documentation.",
    heroImage: "/images/services/general-contracts.jpg",
    capabilities: [
      "Turnkey motorized and solar-assisted borehole water facilities",
      "Community and border-region public infrastructure execution",
      "General institutional procurement, logistics, and multi-lot supplies",
      "Site mobilization, subcontractor coordination, and QA supervision",
      "Milestone tracking, cost discipline, and progress reporting",
      "Formal testing, commissioning, and asset handover management",
    ],
    deliverables: [
      "Project execution schedule and resource mobilization plan",
      "Technical compliance, water-yield/pressure, and site inspection logs",
      "Photographic milestone evidence and progress briefs",
      "Completion certificate package and maintenance guidance",
    ],
    qualityStandards: [
      "Adherence to BOQ, engineering drawings, and statutory site codes",
      "Zero-compromise material vetting and supervised installation",
      "HSE-first field operations safeguarding workers and host communities",
    ],
    typicalClients: [
      "Development Agencies & Intervention Commissions",
      "Federal & State Government Institutions",
      "Local Government & Community Infrastructure Programs",
      "Commercial & Institutional Developers",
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
