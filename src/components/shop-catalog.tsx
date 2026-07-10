"use client";

import { useMemo, useState } from "react";
import { ProductCard } from "@/components/product-card";
import { CATEGORIES, PRODUCTS } from "@/lib/products";
import { cn } from "@/lib/utils";

export function ShopCatalog({ initialCat = "all" }: { initialCat?: string }) {
  const [cat, setCat] = useState<string>(initialCat);

  const products = useMemo(() => {
    if (!cat || cat === "all") return PRODUCTS;
    return PRODUCTS.filter((p) => p.category === cat);
  }, [cat]);

  return (
    <div>
      {/* filter pills + count */}
      <div className="flex flex-col gap-4 border-b border-[#efe7e7] pb-6 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap gap-2">
          {CATEGORIES.map((c) => (
            <button
              key={c.slug}
              type="button"
              onClick={() => setCat(c.slug)}
              className={cn(
                "rounded-full px-5 py-2 text-sm font-medium transition-colors",
                cat === c.slug
                  ? "bg-brand text-white"
                  : "bg-blush/50 text-foreground hover:bg-blush",
              )}
            >
              {c.label}
            </button>
          ))}
        </div>
        <p className="text-sm text-muted-foreground">
          Showing <span className="font-semibold text-foreground">{products.length}</span>{" "}
          {products.length === 1 ? "product" : "products"}
        </p>
      </div>

      {/* grid */}
      {products.length ? (
        <div className="mt-8 grid grid-cols-2 gap-5 sm:gap-6 lg:grid-cols-3 xl:grid-cols-4">
          {products.map((p) => (
            <ProductCard key={p.slug} product={p} />
          ))}
        </div>
      ) : (
        <p className="py-16 text-center text-muted-foreground">No products in this category yet.</p>
      )}
    </div>
  );
}
