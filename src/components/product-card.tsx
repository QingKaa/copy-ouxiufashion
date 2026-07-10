import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Tile } from "@/components/primitives";
import { CATEGORY_LABEL, type Product } from "@/lib/products";

export function ProductCard({ product }: { product: Product }) {
  return (
    <Link
      href={`/product/${product.slug}`}
      className="group block overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-[#efe0e0] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_16px_36px_rgba(107,58,43,0.16)]"
    >
      <div className="relative aspect-[3/4] overflow-hidden">
        <Tile img={product.img} ratio="3 / 4" className="!absolute inset-0 transition-transform duration-500 group-hover:scale-105" />
        <span className="absolute left-3 top-3 rounded-full bg-white/85 px-3 py-1 text-[11px] font-medium uppercase tracking-wide text-brand">
          {CATEGORY_LABEL[product.category]}
        </span>
      </div>
      <div className="flex items-center justify-between gap-2 p-4">
        <div className="min-w-0">
          <h3 className="truncate text-sm font-medium text-foreground">{product.name}</h3>
          <p className="text-xs text-muted-foreground">SKU {product.sku}</p>
        </div>
        <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-blush text-brand transition-transform duration-300 group-hover:rotate-45">
          <ArrowUpRight className="size-4" />
        </span>
      </div>
    </Link>
  );
}
