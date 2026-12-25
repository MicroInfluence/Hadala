export interface GalleryPhoto {
  id: string;
  src: string;
  alt: string;
  caption: string;
  category: "Security Fleet" | "Executive SUVs" | "Hiace Commuter" | "Utility Pickups";
}

export const GALLERY_PHOTOS: GalleryPhoto[] = [
  {
    id: "npf-lineup",
    src: "/images/gallery/hala-photo-car.png",
    alt: "Nigeria Police Force Toyota Land Cruiser patrol pickups lined up for delivery",
    caption: "Nigeria Police Force patrol pickup fleet lineup",
    category: "Security Fleet",
  },
  {
    id: "nptf-crest",
    src: "/images/gallery/hala-photo-car-3.png",
    alt: "Nigeria Police NPTF 2020 Intervention Land Cruiser door emblem",
    caption: "NPTF 2020 Intervention Land Cruiser unit",
    category: "Security Fleet",
  },
  {
    id: "hilux-police-lot",
    src: "/images/gallery/WA0028.jpg",
    alt: "White Toyota Hilux pickup in front of Nigeria Police operational trucks",
    caption: "Toyota Hilux prepared at Police staging lot",
    category: "Security Fleet",
  },
  {
    id: "lc300-front-quarter",
    src: "/images/gallery/WA0016.jpg",
    alt: "Black Toyota Land Cruiser 300 VX front three-quarter view",
    caption: "Toyota Land Cruiser 300 VX, front quarter",
    category: "Executive SUVs",
  },
  {
    id: "lc300-rear-quarter",
    src: "/images/gallery/WA0017.jpg",
    alt: "Black Toyota Land Cruiser 300 VX rear three-quarter view",
    caption: "Toyota Land Cruiser 300 VX, rear quarter",
    category: "Executive SUVs",
  },
  {
    id: "lc300-side",
    src: "/images/gallery/WA0018.jpg",
    alt: "Black Toyota Land Cruiser 300 VX side profile",
    caption: "Toyota Land Cruiser 300 VX, profile view",
    category: "Executive SUVs",
  },
  {
    id: "lc300-front",
    src: "/images/gallery/WA0019.jpg",
    alt: "Black Toyota Land Cruiser 300 VX front grille view",
    caption: "Toyota Land Cruiser 300 VX, front elevation",
    category: "Executive SUVs",
  },
  {
    id: "lc300-rear",
    src: "/images/gallery/WA0020.jpg",
    alt: "Black Toyota Land Cruiser 300 VX rear view",
    caption: "Toyota Land Cruiser 300 VX, rear elevation",
    category: "Executive SUVs",
  },
  {
    id: "lc300-interior",
    src: "/images/gallery/WA0022.jpg",
    alt: "Toyota Land Cruiser 300 beige leather interior console and infotainment screen",
    caption: "Toyota Land Cruiser 300 interior cabin",
    category: "Executive SUVs",
  },
  {
    id: "hiace-side",
    src: "/images/gallery/WA0012.jpg",
    alt: "White Toyota Hiace commuter bus side view",
    caption: "Toyota Hiace commuter van, side view",
    category: "Hiace Commuter",
  },
  {
    id: "hiace-front",
    src: "/images/gallery/WA0013.jpg",
    alt: "White Toyota Hiace commuter bus front view",
    caption: "Toyota Hiace commuter van, front view",
    category: "Hiace Commuter",
  },
  {
    id: "hiace-rear",
    src: "/images/gallery/WA0014.jpg",
    alt: "White Toyota Hiace commuter bus rear view",
    caption: "Toyota Hiace commuter van, rear view",
    category: "Hiace Commuter",
  },
  {
    id: "hiace-cockpit",
    src: "/images/gallery/WA0011.jpg",
    alt: "Toyota Hiace driver cockpit and dashboard",
    caption: "Toyota Hiace cockpit and controls",
    category: "Hiace Commuter",
  },
  {
    id: "hiace-cabin",
    src: "/images/gallery/WA0009.jpg",
    alt: "Toyota Hiace passenger seating rows",
    caption: "Toyota Hiace passenger cabin seating",
    category: "Hiace Commuter",
  },
  {
    id: "hilux-front",
    src: "/images/gallery/WA0015.jpg",
    alt: "White Toyota Hilux double-cab pickup front view",
    caption: "Toyota Hilux double-cab pickup",
    category: "Utility Pickups",
  },
];
