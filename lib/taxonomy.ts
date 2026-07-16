import type { ProcessingType, ProductCategory } from "./types";

export const CATEGORY_LABELS: Record<ProductCategory, string> = {
  "shrimp-prawns": "Shrimp & Prawns",
  fish: "Fish",
  cephalopods: "Cephalopods",
  "crab-lobster": "Crab & Lobster",
  shellfish: "Shellfish",
};

export const CATEGORY_DESCRIPTIONS: Record<ProductCategory, string> = {
  "shrimp-prawns": "Farm-raised and wild-caught shrimp, graded and frozen for every count size.",
  fish: "Whole, gutted, and filleted fish from coastal and inland waters.",
  cephalopods: "Squid, cuttlefish, and octopus cleaned and frozen for texture and flavour.",
  "crab-lobster": "Frozen-alive crab and lobster processed to preserve sweetness and bite.",
  shellfish: "Mussels, clams, and other bivalves cleaned and frozen from coastal farms.",
};

export const PROCESSING_LABELS: Record<ProcessingType, string> = {
  "whole-round": "Whole Round",
  headless: "Headless",
  "peeled-deveined": "Peeled & Deveined",
  butterfly: "Butterfly",
  iqf: "IQF",
  "block-frozen": "Block Frozen",
  "gutted-scaled": "Gutted & Scaled",
  steaks: "Steaks",
  cleaned: "Cleaned",
  rings: "Rings",
  "whole-cleaned": "Whole Cleaned",
  tenderized: "Tenderized",
  "whole-live-frozen": "Frozen-Alive",
  clusters: "Clusters",
  "tails-iqf": "Tails, IQF",
};

export const CATEGORY_ORDER: ProductCategory[] = [
  "shrimp-prawns",
  "fish",
  "cephalopods",
  "crab-lobster",
  "shellfish",
];
