import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { PageBanner } from "@/components/page-banner";
import { ProductGallery } from "@/components/product-gallery";
import { ProductCard } from "@/components/product-card";
import {
  PRODUCTS,
  getProduct,
  getRelated,
  CATEGORY_LABEL,
} from "@/lib/products";

export function generateStaticParams() {
  return PRODUCTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const product = getProduct(slug);
  return product
    ? { title: product.name, description: product.shortDescription }
    : {};
}

export default async function ProductPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) notFound();
  const related = getRelated(product);

  return (
    <>
      <PageBanner title={product.name} crumb={`Shop / ${CATEGORY_LABEL[product.category]}`} />

      <section className="bg-background py-12 sm:py-16">
        <div className="container-ox grid gap-10 lg:grid-cols-2 lg:gap-14">
          <ProductGallery images={product.gallery} name={product.name} />

          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand">
              {CATEGORY_LABEL[product.category]}
            </p>
            <h1 className="mt-2 font-heading text-3xl text-wine sm:text-4xl">
              {product.name}
            </h1>
            <p className="mt-1 text-sm text-muted-foreground">SKU {product.sku}</p>
            <p className="mt-5 text-[15px] leading-relaxed text-foreground/90">
              {product.shortDescription}
            </p>

            <div className="mt-7 flex flex-wrap gap-3">
              <Link href="/#contact" className="btn-brand">
                Inquire Now
              </Link>
              <Link href="/shop" className="btn-outline">
                Back to Shop
              </Link>
            </div>

            <dl className="mt-8 divide-y divide-border overflow-hidden rounded-xl border border-border">
              {product.specs.map((s) => (
                <div key={s.label} className="flex gap-4 px-5 py-3 text-sm">
                  <dt className="w-40 shrink-0 text-muted-foreground">{s.label}</dt>
                  <dd className="text-foreground">{s.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      <section className="bg-blush/40 py-14">
        <div className="container-ox max-w-3xl">
          <h2 className="h-section text-2xl">Product Details</h2>
          <div className="mt-4 h-[3px] w-16 rounded-full bg-brand" />
          <p className="mt-5 text-[15px] leading-relaxed text-foreground/90">
            {product.description}
          </p>
        </div>
      </section>

      {related.length > 0 && (
        <section className="bg-background py-14 sm:py-20">
          <div className="container-ox">
            <h2 className="h-section mb-8 text-center text-2xl sm:text-3xl">
              You May Also Like
            </h2>
            <div className="mx-auto mb-8 h-[3px] w-16 rounded-full bg-brand" />
            <div className="grid grid-cols-2 gap-5 sm:gap-6 lg:grid-cols-4">
              {related.map((p) => (
                <ProductCard key={p.slug} product={p} />
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
