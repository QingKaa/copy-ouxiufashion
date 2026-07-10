import type { Metadata } from "next";
import { ShopCatalog } from "@/components/shop-catalog";
import { PageBanner } from "@/components/page-banner";
import { CATEGORIES } from "@/lib/products";

export const metadata: Metadata = {
  title: "Shop",
  description: "Browse the OuXiu product catalog — lingerie, athleisure, fashion wear and accessories.",
};

export default async function ShopPage({
  searchParams,
}: {
  searchParams: Promise<{ cat?: string }>;
}) {
  const { cat } = await searchParams;
  const initial = cat && CATEGORIES.some((c) => c.slug === cat) ? cat : "all";

  return (
    <>
      <PageBanner title="Products" crumb="Shop" />
      <section className="bg-background py-14 sm:py-20">
        <div className="container-ox">
          <ShopCatalog initialCat={initial} />
        </div>
      </section>
    </>
  );
}
