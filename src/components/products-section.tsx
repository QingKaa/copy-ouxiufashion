import { ArrowUpRight } from "lucide-react";
import { SectionHeading } from "@/components/primitives";
import { Reveal } from "@/components/reveal";
import { PRODUCT_CATEGORIES } from "@/lib/content";

export function ProductsSection() {
  return (
    <section id="products" className="bg-blush/40 py-20 sm:py-28">
      <div className="container-ox">
        <Reveal>
          <SectionHeading
            eyebrow="Capabilities"
            title="Our Products"
            subtitle="Four core categories engineered for fit, performance and scale."
          />
        </Reveal>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {PRODUCT_CATEGORIES.map((cat, i) => (
            <Reveal key={cat.name} delay={(i % 4) * 90}>
              <a
                href={cat.href}
                className="group block overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-[#efe0e0] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_16px_36px_rgba(107,58,43,0.16)]"
              >
                <div className="relative aspect-[3/4] overflow-hidden">
                  <div className="absolute inset-0 tile-fallback transition-transform duration-500 group-hover:scale-105" />
                  <div
                    className="absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-105"
                    style={{ backgroundImage: `url(${cat.img})` }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-deep/70 via-deep/5 to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 flex items-end justify-between p-5">
                    <h3 className="font-heading text-xl text-white drop-shadow">{cat.name}</h3>
                    <span className="flex size-9 items-center justify-center rounded-full bg-white/90 text-brand transition-transform duration-300 group-hover:rotate-45">
                      <ArrowUpRight className="size-4" />
                    </span>
                  </div>
                </div>
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
