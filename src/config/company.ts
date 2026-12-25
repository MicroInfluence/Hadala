export interface CompanyProfileConfig {
  legalName: string;
  shortName: string;
  formerName: string;
  tagline: string;
  vision: string;
  email: string;
  phonePrimary: string;
  phoneSecondary: string;
  address: string;
  cityState: string;
  officeHours: string;
  rcNumber: string;
  leadershipName: string;
  leadershipTitle: string;
  linkedinUrl: string;
}

export const COMPANY: CompanyProfileConfig = {
  legalName: "Hadala Nig Ltd",
  shortName: "Hadala",
  formerName: "E.T.A Global Projects Ltd",
  tagline: "Institutional Fleet Supply. Strategic Advisory. Turnkey Delivery.",
  vision:
    "To be a leading force in the industries we serve—driven by innovation, integrity, and a steadfast commitment to exceeding client expectations while building lasting relationships grounded in trust and mutual success.",
  email: "info@hadala.com.ng",
  phonePrimary: "+234 806 315 9213",
  phoneSecondary: "+234 705 470 6999",
  address: "Emab Plaza, Aminu Kano Crescent, Wuse 2",
  cityState: "Abuja, FCT, Nigeria",
  officeHours: "Monday – Friday, 8:00 AM – 5:00 PM WAT",
  rcNumber: "",
  leadershipName: "Trust Aigbogun",
  leadershipTitle: "Managing Director",
  linkedinUrl: "",
};

export interface BoardMember {
  initials: string;
  name: string;
  role: string;
  focus: string;
  isLead?: boolean;
}

export const BOARD_DIRECTORS: BoardMember[] = [
  {
    initials: "TA",
    name: "Trust Aigbogun",
    role: "Managing Director",
    focus:
      "Executive stewardship across corporate strategy, institutional fleet procurement, and public-private contracting delivery.",
    isLead: true,
  },
  {
    initials: "GA",
    name: "Gift Aigbogun",
    role: "Director",
    focus:
      "Board oversight of corporate operations, client engagement, and service quality governance.",
  },
  {
    initials: "MH",
    name: "Mohammed Nafisat Hassana",
    role: "Director",
    focus:
      "Board oversight of institutional partnerships, administrative compliance, and multi-sector mandate execution.",
  },
];

export interface CorePillar {
  number: string;
  title: string;
  summary: string;
}

export const CORE_PILLARS: CorePillar[] = [
  {
    number: "01",
    title: "Quality Assurance",
    summary:
      "Uncompromising procurement and execution standards across every vehicle delivered, advisory report issued, and civil asset commissioned.",
  },
  {
    number: "02",
    title: "Customer-Centric Approach",
    summary:
      "Every mandate begins with listening closely to institutional goals, operational realities, and compliance obligations to deliver aligned outcomes.",
  },
  {
    number: "03",
    title: "Innovation at Its Core",
    summary:
      "Continuously adopting modern sourcing models, fleet logistics systems, and contemporary advisory methodologies to keep partners ahead.",
  },
  {
    number: "04",
    title: "Ethical Business Practices",
    summary:
      "Transparent contracting, strict documentation integrity, and principled stewardship safeguard every public and private sector partnership.",
  },
];

export interface ClientCredential {
  acronym: string;
  name: string;
  engagement: string;
  sector: string;
}

export const VERIFIED_CLIENTS: ClientCredential[] = [
  {
    acronym: "NPF",
    name: "The Nigeria Police Force",
    engagement: "Police SUVs & Hilux Utility Fleet Delivery",
    sector: "National Security & Fleet",
  },
  {
    acronym: "BCDA",
    name: "Border Communities Development Agency",
    engagement: "Motorized Borehole Facility — Edo State",
    sector: "Public Water Infrastructure",
  },
  {
    acronym: "AUDA-NEPAD",
    name: "African Union Development Agency",
    engagement: "Institutional Capacity-Building Workshops",
    sector: "Multilateral Advisory",
  },
];
