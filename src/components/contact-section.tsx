import { MapPin, Phone, Mail, User } from "lucide-react";
import { SectionHeading } from "@/components/primitives";
import { Reveal } from "@/components/reveal";
import { KEY_OFFICES, OTHER_OFFICES, type Office } from "@/lib/content";

function OfficeCard({ o, primary = false }: { o: Office; primary?: boolean }) {
  return (
    <div
      className={
        primary
          ? "h-full rounded-2xl border border-brand/20 bg-white p-7 shadow-[0_10px_30px_rgba(107,58,43,0.10)]"
          : "h-full rounded-xl border border-[#efe7e7] bg-white p-6"
      }
    >
      <span className="text-xs font-semibold uppercase tracking-[0.2em] text-brand">
        {o.region}
      </span>
      <h3 className={"mt-2 " + (primary ? "text-xl" : "text-base") + " text-wine"}>{o.title}</h3>

      <address className="mt-3 flex items-start gap-2 not-italic text-sm leading-relaxed text-muted-foreground">
        <MapPin className="mt-0.5 size-4 shrink-0 text-brand" />
        <span>
          {o.lines.map((l) => (
            <span key={l} className="block">
              {l}
            </span>
          ))}
        </span>
      </address>

      {o.contact && (
        <p className="mt-3 flex items-center gap-2 text-sm text-foreground">
          <User className="size-4 text-brand" /> {o.contact}
        </p>
      )}
      {o.phone && (
        <p className="mt-2 flex items-center gap-2 text-sm text-foreground">
          <Phone className="size-4 text-brand" />
          <a href={`tel:${o.phone.replace(/\s+/g, "")}`} className="hover:text-brand">
            {o.phone}
          </a>
        </p>
      )}
      {o.email && (
        <p className="mt-2 flex items-center gap-2 text-sm text-foreground">
          <Mail className="size-4 text-brand" />
          <a href={`mailto:${o.email}`} className="break-all hover:text-brand">
            {o.email}
          </a>
        </p>
      )}
    </div>
  );
}

export function ContactSection() {
  return (
    <section id="contact" className="bg-background py-20 sm:py-28">
      <div className="container-ox">
        <Reveal>
          <SectionHeading
            eyebrow="Get In Touch"
            title="Key Contact Offices"
            subtitle="Reach our global business team directly — we respond within one business day."
          />
        </Reveal>

        <div className="mt-14 grid gap-6 md:grid-cols-2">
          {KEY_OFFICES.map((o, i) => (
            <Reveal key={o.title} delay={i * 120}>
              <OfficeCard o={o} primary />
            </Reveal>
          ))}
        </div>

        <Reveal>
          <h3 className="mt-16 text-center font-heading text-2xl text-wine">
            Other Offices
            <span className="ml-2 align-middle text-sm font-sans font-normal uppercase tracking-widest text-muted-foreground">
              For Reference
            </span>
          </h3>
        </Reveal>

        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {OTHER_OFFICES.map((o, i) => (
            <Reveal key={o.title} delay={(i % 3) * 90}>
              <OfficeCard o={o} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
