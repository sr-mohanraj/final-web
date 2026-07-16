export type ProductCategory =
  | "shrimp-prawns"
  | "fish"
  | "cephalopods"
  | "crab-lobster"
  | "shellfish";

export type ProcessingType =
  | "whole-round"
  | "headless"
  | "peeled-deveined"
  | "butterfly"
  | "iqf"
  | "block-frozen"
  | "gutted-scaled"
  | "steaks"
  | "cleaned"
  | "rings"
  | "whole-cleaned"
  | "tenderized"
  | "whole-live-frozen"
  | "clusters"
  | "tails-iqf";

export interface Product {
  id: string;
  name: string;
  scientificName: string;
  category: ProductCategory;
  processingTypes: ProcessingType[];
  sizes: string[];
  packing: string;
  shelfLife: string;
  certifications: string[];
  image: string | null;
  imageAlt: string;
  description: string;
  featured: boolean;
}

export interface Certification {
  id: string;
  name: string;
  fullName: string;
  issuer: string;
  description: string;
  issued: string;
  validUntil: string;
  pdfUrl: string;
}

export interface TimelineEntry {
  year: string;
  title: string;
  description: string;
}

export interface MarketRegion {
  id: string;
  name: string;
  countries: string[];
  notes: string;
}

export interface FreezingProcess {
  id: string;
  name: string;
  icon: string;
  shortDescription: string;
  details: string;
}

export interface Testimonial {
  id: string;
  quote: string;
  author: string;
  company: string;
  logo: string | null;
}
