import type { ServiceSlug } from "./services.ts";

export interface RepresentativeProject {
  id: string;
  code: string;
  title: string;
  client: string;
  category: string;
  serviceSlug: ServiceSlug;
  sector: string;
  location?: string;
  scopeSummary: string;
  deliverablesHighlight: string;
  status: string;
  verified: boolean;
  image: string;
}

export const REPRESENTATIVE_PROJECTS: RepresentativeProject[] = [
  {
    id: "npf-fleet-delivery",
    code: "PRJ-01",
    title: "Delivery of Police SUVs & Hilux Utility Fleet",
    client: "The Nigeria Police Force (NPF)",
    category: "Vehicle Solutions",
    serviceSlug: "vehicle-solutions",
    sector: "Security & Institutional Fleet",
    location: "Nigeria",
    scopeSummary:
      "Procurement, pre-delivery verification, and formal agency delivery of operational SUVs and 4x4 Hilux utility vehicles supporting institutional mobility and security operations.",
    deliverablesHighlight:
      "Operational SUVs & 4x4 Hilux fleet inspected, documented, and handed over",
    status: "Completed & Delivered",
    verified: true,
    image: "/images/projects/npf-fleet-delivery.jpg",
  },
  {
    id: "bcda-borehole-edo",
    code: "PRJ-02",
    title: "Construction of Motorized Borehole Facility — Edo State",
    client: "Border Communities Development Agency (BCDA)",
    category: "General Contracts",
    serviceSlug: "general-contracts",
    sector: "Public Water Infrastructure",
    location: "Edo State",
    scopeSummary:
      "Turnkey civil and mechanical execution of a motorized borehole water facility engineered to expand reliable clean-water access for host border communities in Edo State.",
    deliverablesHighlight:
      "Drilling, elevated storage tank tower, pipework reticulation & fetch station",
    status: "Completed & Commissioned",
    verified: true,
    image: "/images/projects/bcda-borehole-edo.jpg",
  },
  {
    id: "auda-nepad-workshops",
    code: "PRJ-03",
    title: "Institutional Capacity-Building Workshops",
    client: "African Union Development Agency (AUDA-NEPAD)",
    category: "General Consultancies",
    serviceSlug: "general-consultancies",
    sector: "Multilateral Advisory & Training",
    location: "Nigeria",
    scopeSummary:
      "Design coordination, logistical execution, and facilitation support for structured capacity-building workshops strengthening institutional delivery and stakeholder alignment.",
    deliverablesHighlight:
      "Workshop coordination, delegate materials, facilitation & executive reporting",
    status: "Completed",
    verified: true,
    image: "/images/projects/auda-nepad-workshop.jpg",
  },
  {
    id: "mda-fleet-procurement-scope",
    code: "CAP-04",
    title: "MDA & Enterprise Fleet Procurement Program",
    client: "Public & Private Sector Mandate",
    category: "Vehicle Solutions",
    serviceSlug: "vehicle-solutions",
    sector: "Corporate & Government Mobility",
    scopeSummary:
      "Scalable multi-vehicle sourcing and staged delivery framework for ministries, agencies, and enterprise groups requiring standardized utility and executive fleets.",
    deliverablesHighlight:
      "Specification alignment, OEM sourcing, fleet inspection & phased handover",
    status: "Representative Capability Scope",
    verified: false,
    image: "/images/services/vehicle-solutions.jpg",
  },
  {
    id: "strategy-procurement-advisory-scope",
    code: "CAP-05",
    title: "Organizational Strategy & Procurement Advisory",
    client: "Institutional Advisory Mandate",
    category: "General Consultancies",
    serviceSlug: "general-consultancies",
    sector: "Management & Operations",
    scopeSummary:
      "Comprehensive advisory engagement covering operational diagnostics, growth strategy formulation, process streamlining, and staff capability development.",
    deliverablesHighlight:
      "Diagnostic review, tailored strategy blueprint & executive training sessions",
    status: "Representative Capability Scope",
    verified: false,
    image: "/images/services/general-consultancies.jpg",
  },
  {
    id: "community-water-civil-scope",
    code: "CAP-06",
    title: "Turnkey Community Civil & Water Infrastructure",
    client: "Development Program Mandate",
    category: "General Contracts",
    serviceSlug: "general-contracts",
    sector: "Public Works & Utilities",
    scopeSummary:
      "End-to-end prime contracting model covering engineering mobilization, solar/motorized water infrastructure, general supplies, and quality-assured commissioning.",
    deliverablesHighlight:
      "Full mobilization, QA/QC field supervision, testing & asset handover",
    status: "Representative Capability Scope",
    verified: false,
    image: "/images/services/general-contracts.jpg",
  },
];
