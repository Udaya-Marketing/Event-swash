import { CatalogueClient } from "@/components/catalogue-client";
import { PageIntro } from "@/components/site-ui";
import { equipmentCategoryPages } from "@/lib/equipment-categories";
import type { ProductCategory } from "@/lib/products";

export function EquipmentCategoryPage({ category }: { category: ProductCategory }) {
  const page = equipmentCategoryPages[category];

  return (
    <>
      <PageIntro
        label={`${category} · BENGALURU`}
        title={page.heading}
        intro={page.intro}
      />
      <section className="section catalogue-section">
        <CatalogueClient initialCategory={category} lockedCategory />
      </section>
    </>
  );
}
