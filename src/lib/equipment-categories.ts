import type { Metadata } from "next";
import type { ProductCategory } from "@/lib/products";

type EquipmentCategoryPage = {
  slug: string;
  heading: string;
  intro: string;
  title: string;
  description: string;
};

export const equipmentCategoryPages: Record<ProductCategory, EquipmentCategoryPage> = {
  "LED screen": {
    slug: "led-screen",
    heading: "LED screen rentals for events in Bengaluru.",
    intro: "Browse LED screen reference listings and compare published rates. Confirm pixel pitch, installation and content requirements with the Event Swash team.",
    title: "LED Screen Rental in Bengaluru",
    description: "Explore LED wall sizes and reference rental rates for events in Bengaluru. Confirm pixel pitch, installation and availability with Event Swash.",
  },
  Lighting: {
    slug: "lighting",
    heading: "Event lighting for the moments that matter.",
    intro: "Explore stage and effect lighting references, including moving-head lighting. Ask Event Swash to confirm current equipment, setup and availability.",
    title: "Event Lighting Rental in Bengaluru",
    description: "Explore stage and effect lighting options for events in Bengaluru. Ask Event Swash to confirm current equipment, setup and availability.",
  },
  "Sound system": {
    slug: "sound-system",
    heading: "Sound equipment for clear, confident events.",
    intro: "Browse sound equipment reference listings and published rates. Confirm the audio configuration, included items and availability for your venue.",
    title: "Sound System Rental in Bengaluru",
    description: "Browse sound equipment reference listings in Bengaluru, including audio mixing equipment. Confirm configurations, rates and availability with Event Swash.",
  },
  Projector: {
    slug: "projector",
    heading: "Projectors to bring your content into view.",
    intro: "Compare projector reference listings and published rates. Confirm brightness, throw distance, inputs and included accessories for your room.",
    title: "Projector Rental in Bengaluru",
    description: "Compare projector reference listings and rates for events in Bengaluru. Confirm brightness, throw distance, inputs and availability with Event Swash.",
  },
};

export function equipmentCategoryMetadata(category: ProductCategory): Metadata {
  const page = equipmentCategoryPages[category];
  return {
    title: page.title,
    description: page.description,
    alternates: { canonical: `/${page.slug}` },
    openGraph: {
      title: `${page.title} | Event Swash`,
      description: page.description,
      url: `/${page.slug}`,
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: `${page.title} | Event Swash`,
      description: page.description,
    },
  };
}
