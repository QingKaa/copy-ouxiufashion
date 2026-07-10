import { SectionHeading, Tile } from "@/components/primitives";
import { Reveal } from "@/components/reveal";
import { PROCESS } from "@/lib/content";

export function ProcessSection() {
  return (
    <section className="bg-background py-20 sm:py-28">
      <div className="container-ox">
        <Reveal>
          <SectionHeading
            eyebrow="From Brief To Dispatch"
            title="Production Process"
            subtitle="A transparent nine-step workflow with quality gates at every stage."
          />
        </Reveal>

        <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {PROCESS.map((s, i) => (
            <Reveal key={s.step} delay={(i % 3) * 90}>
              <article className="group h-full overflow-hidden rounded-2xl border border-[#efe7e7] bg-white shadow-sm transition-shadow duration-300 hover:shadow-[0_14px_34px_rgba(107,58,43,0.13)]">
                <div className="relative">
                  <Tile img={s.img} ratio="16 / 10" />
                  <span className="absolute left-4 top-4 flex size-11 items-center justify-center rounded-full bg-brand font-heading text-lg font-semibold text-white shadow-md">
                    {s.step}
                  </span>
                </div>
                <div className="p-6">
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand">
                    Step {s.step}
                  </p>
                  <h3 className="mt-2 text-lg leading-snug text-wine">{s.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{s.desc}</p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
