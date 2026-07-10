import { SectionHeading } from "@/components/primitives";
import { Reveal } from "@/components/reveal";
import { PARTNERS } from "@/lib/content";

export function GlobalPartnerSection() {
  return (
    <section className="bg-background py-20 sm:py-28">
      <div className="container-ox">
        <Reveal>
          <SectionHeading
            eyebrow="Trusted Worldwide"
            title="Global Partner"
            subtitle="We proudly manufacture for leading fashion brands across the globe."
          />
        </Reveal>

        <Reveal delay={120}>
          <ul className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
            {PARTNERS.map((name) => (
              <li
                key={name}
                className="flex aspect-[3/2] items-center justify-center rounded-lg border border-[#efe7e7] bg-white px-3 text-center font-heading text-lg text-wine/70 grayscale transition-all duration-300 hover:grayscale-0 hover:text-brand hover:shadow-sm"
              >
                {name}
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
