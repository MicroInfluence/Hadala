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
    title: "Delivery of Police SUVs and Hilux Fleet",
    client: "The Nigeria Police Force (NPF)",
    category: "Vehicle Solutions",
    serviceSlug: "vehicle-solutions",
    sector: "Security Fleet",
    location: "Nigeria",
    scopeSummary:
      "Procurement, inspection, and delivery of operational Land Cruiser patrol pickups, SUVs, and 4x4 Hilux vehicles.",
    deliverablesHighlight:
      "Patrol pickups, SUVs, and 4x4 Hilux fleet inspected and delivered",
    status: "Completed and Delivered",
    verified: true,
    image: "/images/gallery/hala-photo-car.png",
  },
  {
    id: "bcda-borehole-edo",
    code: "PRJ-02",
    title: "Motorized Borehole Facility, Edo State",
    client: "Border Communities Development Agency (BCDA)",
    category: "General Contracts",
    serviceSlug: "general-contracts",
    sector: "Water Infrastructure",
    location: "Edo State",
    scopeSummary:
      "Construction of a motorized borehole facility expanding clean water access for border communities in Edo State.",
    deliverablesHighlight:
      "Drilling, elevated storage tower, pipework, and fetch station",
    status: "Completed and Commissioned",
    verified: true,
    image: "/images/projects/bcda-borehole-edo.jpg",
  },
  {
    id: "auda-nepad-workshops",
    code: "PRJ-03",
    title: "Capacity-Building Workshops",
    client: "African Union Development Agency (AUDA-NEPAD)",
    category: "General Consultancies",
    serviceSlug: "general-consultancies",
    sector: "Advisory and Training",
    location: "Nigeria",
    scopeSummary:
      "Coordination, logistics, and facilitation support for institutional capacity-building workshops.",
    deliverablesHighlight:
      "Workshop logistics, delegate materials, facilitation, and reporting",
    status: "Completed",
    verified: true,
    image: "/images/projects/auda-nepad-workshop.jpg",
  },
  {
    id: "mda-fleet-procurement-scope",
    code: "CAP-04",
    title: "MDA and Enterprise Fleet Procurement",
    client: "Public and Private Sector",
    category: "Vehicle Solutions",
    serviceSlug: "vehicle-solutions",
    sector: "Mobility",
    scopeSummary:
      "Multi-vehicle sourcing and staged delivery of Land Cruiser SUVs, Hiace vans, and Hilux pickups for institutional fleets.",
    deliverablesHighlight:
      "Specification alignment, sourcing, inspection, and phased handover",
    status: "Capability Scope",
    verified: false,
    image: "/images/gallery/WA0018.jpg",
  },
  {
    id: "strategy-procurement-advisory-scope",
    code: "CAP-05",
    title: "Strategy and Procurement Advisory",
    client: "Institutional Advisory",
    category: "General Consultancies",
    serviceSlug: "general-consultancies",
    sector: "Management",
    scopeSummary:
      "Operational diagnostics, growth strategy, process streamlining, and executive training.",
    deliverablesHighlight:
      "Diagnostic review, strategy blueprint, and training sessions",
    status: "Capability Scope",
    verified: false,
    image: "/images/services/general-consultancies.jpg",
  },
  {
    id: "community-water-civil-scope",
    code: "CAP-06",
    title: "Community Water and Civil Works",
    client: "Development Programs",
    category: "General Contracts",
    serviceSlug: "general-contracts",
    sector: "Public Works",
    scopeSummary:
      "Turnkey mobilization, solar and motorized water infrastructure, and general institutional supplies.",
    deliverablesHighlight:
      "Mobilization, field supervision, testing, and asset handover",
    status: "Capability Scope",
    verified: false,
    image: "/images/services/general-contracts.jpg",
  },
];
