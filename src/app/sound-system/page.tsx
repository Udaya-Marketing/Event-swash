import type { Metadata } from "next";
import { EquipmentCategoryPage } from "@/components/equipment-category-page";
import { equipmentCategoryMetadata } from "@/lib/equipment-categories";

export const metadata: Metadata = equipmentCategoryMetadata("Sound system");

export default function SoundSystemPage() {
  return <EquipmentCategoryPage category="Sound system" />;
}
