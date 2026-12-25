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
  tagline: "Vehicle Supply, Advisory, and Contracting Across Nigeria.",
  vision:
    "Our vision is to be a leading force in the industries we serve, driven by innovation, integrity, and a commitment to exceeding client expectations. We build lasting relationships grounded in trust and mutual success.",
  email: "info@hadala.com.ng",
  phonePrimary: "+234 806 315 9213",
  phoneSecondary: "+234 705 470 6999",
  address: "Emab Plaza, Aminu Kano Crescent, Wuse 2",
  cityState: "Abuja, FCT, Nigeria",
  officeHours: "Monday to Friday, 8:00 AM to 5:00 PM WAT",
  rcNumber: "",
  leadershipName: "Trust Aigbogun",
  leadershipTitle: "Managing Director",
  linkedinUrl: "",
};

export const ABOUT_INTRO =
  "At Hadala Nig Ltd (formerly E.T.A Global Projects Ltd), we are a dynamic and versatile company delivering dependable services across vehicle supply, business consultancies, and general contracts. Built on excellence and a dedicated team of professionals, we serve public institutions and private enterprises across Nigeria.";

export const ABOUT_COMMITMENT =
  "Our commitment goes beyond delivering products and services. We build enduring partnerships with our clients, foster growth, and contribute positively to the communities we serve.";

export interface BoardMember {
  initials: string;
  name: string;
  role: string;
  photo: string;
  focus: string;
  isLead?: boolean;
}

export const BOARD_DIRECTORS: BoardMember[] = [
  {
    initials: "TA",
    name: "Trust Aigbogun",
    role: "Managing Director",
    photo: "/images/team/trust-aigbogun.png",
    focus:
      "Executive leadership across corporate strategy, institutional fleet supply, and general contracting delivery.",
    isLead: true,
  },
  {
    initials: "GA",
    name: "Gift Aigbogun",
    role: "Director",
    photo: "/images/team/gift-aigbogun.png",
    focus:
      "Oversight of corporate operations, client engagement, and service quality governance.",
  },
  {
    initials: "MH",
    name: "Mohammed Nafisat Hassana",
    role: "Director",
    photo: "/images/team/mohammed-nafisat-hassana.png",
    focus:
      "Oversight of institutional partnerships, administrative compliance, and mandate execution.",
  },
];

export interface CorePillar {
  title: string;
  summary: string;
}

export const CORE_PILLARS: CorePillar[] = [
  {
    title: "Integrity",
    summary:
      "We uphold ethical standards, transparency, and honesty across every client, partner, and stakeholder engagement.",
  },
  {
    title: "Excellence",
    summary:
      "We continuously improve our delivery to exceed expectations with no compromise on quality.",
  },
  {
    title: "Customer-Centric",
    summary:
      "We listen to each client's specific goals to deliver practical, aligned solutions.",
  },
  {
    title: "Innovation",
    summary:
      "We adapt to changing demands and adopt modern approaches to stay ahead in every sector we serve.",
  },
];

export interface Differentiator {
  title: string;
  summary: string;
  href: string;
}

export const WHAT_SETS_US_APART: Differentiator[] = [
  {
    title: "Comprehensive Vehicle Solutions",
    summary:
      "From a single vehicle to an entire institutional fleet, we supply reliable automobiles aligned to operational needs.",
    href: "/services/vehicle-solutions",
  },
  {
    title: "Expert Consultancy Services",
    summary:
      "Seasoned consultants providing industry-specific insight, strategy, and implementation support.",
    href: "/services/general-consultancies",
  },
  {
    title: "Reliable Contracting Services",
    summary:
      "Project-based and long-term contracts executed professionally, on schedule, and to high standards.",
    href: "/services/general-contracts",
  },
];

export interface ClientCredential {
  acronym: string;
  name: string;
  engagement: string;
  logo: string;
}

export const VERIFIED_CLIENTS: ClientCredential[] = [
  {
    acronym: "NPF",
    name: "The Nigeria Police Force",
    engagement: "Police SUVs and Hilux Fleet Delivery",
    logo: "/images/clients/npf-logo.jpg",
  },
  {
    acronym: "BCDA",
    name: "Border Communities Development Agency",
    engagement: "Motorized Borehole Facility, Edo State",
    logo: "/images/clients/bcda-logo.jpg",
  },
  {
    acronym: "AUDA-NEPAD",
    name: "African Union Development Agency",
    engagement: "Capacity-Building Workshops",
    logo: "/images/clients/auda-nepad-logo.png",
  },
];
