import { SectionHeading, Tile } from "@/components/primitives";
import { Reveal } from "@/components/reveal";
import { CHINA_BLURB, BANGLADESH_BLURB } from "@/lib/content";

const COLS = [
  {
    title: "Factories in China",
    img: "/images/factory-china.jpg",
    body: CHINA_BLURB,
    tag: "Guangzhou · Yiwu · Shantou",
  },
  {
    title: "Factories in Bangladesh",
    img: "/images/factory-bangladesh.jpg",
    body: BANGLADESH_BLURB,
    tag: "Dhaka",
  },
];

export function WhyChooseSection() {
  return (
    <section id="about" className="bg-background py-20 sm:py-28">
      <div className="container-ox">
        <Reveal>
          <SectionHeading
            eyebrow="Why Choose OuXiu?"
            title="China and Bangladesh Dual Production"
            subtitle="Two complementary manufacturing bases — seamless innovation in China, high-volume cut-and-sew in Bangladesh."
          />
        </Reveal>

        <div className="mt-14 grid gap-10 md:grid-cols-2 md:gap-8">
          {COLS.map((c, i) => (
            <Reveal key={c.title} delay={i * 120}>
              <article className="overflow-hidden rounded-2xl border border-[#efe7e7] bg-white shadow-sm">
                <Tile img={c.img} ratio="16 / 9" />
                <div className="p-7 sm:p-9">
                  <span className="text-xs font-semibold uppercase tracking-[0.2em] text-brand">
                    {c.tag}
                  </span>
                  <h3 className="mt-2 text-2xl text-wine">{c.title}</h3>
                  <p className="mt-4 text-[15px] leading-relaxed text-muted-foreground">
                    {c.body}
                  </p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
