import { TrendingUp, Lightbulb, ScanSearch, Shirt, Factory, ShieldCheck, Truck, Headset } from "lucide-react";
import { SectionHeading } from "@/components/primitives";
import { Reveal } from "@/components/reveal";
import { END_TO_END } from "@/lib/content";

const ICONS = [TrendingUp, Lightbulb, ScanSearch, Shirt, Factory, ShieldCheck, Truck, Headset];

export function EndToEndSection() {
  return (
    <section id="services" className="bg-blush/40 py-20 sm:py-28">
      <div className="container-ox">
        <Reveal>
          <SectionHeading
            eyebrow="Full-Cycle OEM / ODM"
            title="End To End Solution"
            subtitle="From first trend read to post-shipment follow-up — one accountable partner across the entire production journey."
          />
        </Reveal>

        <div className="mt-14 grid grid-cols-2 gap-5 lg:grid-cols-4">
          {END_TO_END.map((s, i) => {
            const Icon = ICONS[i] ?? TrendingUp;
            return (
              <Reveal key={s.n} delay={(i % 4) * 80}>
                <div className="group relative h-full rounded-xl border border-[#efe0e0] bg-white p-6 text-center transition-all duration-300 hover:-translate-y-1 hover:border-brand/40 hover:shadow-[0_12px_30px_rgba(107,58,43,0.12)]">
                  <span className="absolute right-4 top-3 font-heading text-3xl text-rose">
                    {s.n}
                  </span>
                  <div className="mx-auto flex size-14 items-center justify-center rounded-full bg-blush text-brand transition-colors group-hover:bg-brand group-hover:text-white">
                    <Icon className="size-6" />
                  </div>
                  <h3 className="mt-4 text-base leading-snug text-foreground">{s.title}</h3>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
