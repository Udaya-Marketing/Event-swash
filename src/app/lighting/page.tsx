import type { Metadata } from "next";
import { EquipmentCategoryPage } from "@/components/equipment-category-page";
import { equipmentCategoryMetadata } from "@/lib/equipment-categories";

export const metadata: Metadata = equipmentCategoryMetadata("Lighting");

export default function LightingPage() {
  return <EquipmentCategoryPage category="Lighting" />;
}
