import { Play } from "lucide-react";
import { SectionHeading } from "@/components/primitives";
import { Reveal } from "@/components/reveal";
import { CHINA_BLURB, BANGLADESH_BLURB } from "@/lib/content";

export function StorySection() {
  return (
    <section className="bg-blush/40 py-20 sm:py-28">
      <div className="container-ox">
        <Reveal>
          <SectionHeading eyebrow="Our Story" title="Two Bases, One Standard" />
        </Reveal>

        <Reveal delay={100}>
          <div className="relative mx-auto mt-12 max-w-4xl overflow-hidden rounded-2xl shadow-lg">
            <div className="aspect-video w-full bg-cover bg-center tile-fallback" style={{ backgroundImage: "url('/images/story-poster.jpg')" }} />
            <div className="absolute inset-0 flex items-center justify-center bg-deep/30">
              <span className="flex size-16 items-center justify-center rounded-full bg-white/90 text-brand shadow-xl transition-transform duration-300 hover:scale-110">
                <Play className="size-7 translate-x-0.5 fill-brand" />
              </span>
            </div>
          </div>
        </Reveal>

        <div className="mx-auto mt-12 grid max-w-4xl gap-8 md:grid-cols-2">
          {[
            { title: "China Production", body: CHINA_BLURB },
            { title: "Bangladesh Production", body: BANGLADESH_BLURB },
          ].map((c, i) => (
            <Reveal key={c.title} delay={i * 120}>
              <div className="rounded-2xl border border-[#efe0e0] bg-white p-7">
                <h3 className="text-xl text-wine">{c.title}</h3>
                <p className="mt-3 text-[15px] leading-relaxed text-muted-foreground">{c.body}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
