import Link from "next/link";
import { ArrowRight } from "lucide-react";

export function HeroSection() {
  return (
    <section className="relative flex min-h-[88vh] items-center justify-center overflow-hidden">
      {/* real runway photo — falls back to the brand gradient below when the file is pending */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: "url('/images/hero.jpg')" }}
        aria-hidden
      />
      {/* brand wash for legibility */}
      <div className="absolute inset-0 bg-gradient-to-b from-brand/85 via-wine/75 to-deep/85" aria-hidden />

      <div className="container-ox relative z-10 py-36 text-center text-white">
        <p className="mb-5 text-sm font-medium uppercase tracking-[0.35em] text-white/80">
          China &amp; Bangladesh Apparel Manufacturing
        </p>
        <h1 className="font-heading text-[2.75rem] font-semibold uppercase leading-[1.05] tracking-wide drop-shadow-sm sm:text-6xl lg:text-7xl">
          Bringing Your
          <br />
          Vision To Life
        </h1>
        <Link
          href="/shop"
          className="mt-10 inline-flex items-center gap-2 rounded-full bg-white px-9 py-4 text-sm font-semibold uppercase tracking-wide text-brand shadow-lg transition-transform duration-300 hover:scale-[1.04]"
        >
          View Products
          <ArrowRight className="size-4" />
        </Link>
      </div>

      {/* bottom fade into page */}
      <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-background to-transparent" aria-hidden />
    </section>
  );
}
