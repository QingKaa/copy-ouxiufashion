import Link from "next/link";
import { ChevronRight } from "lucide-react";

export function PageBanner({
  title,
  crumb,
}: {
  title: string;
  crumb: string;
}) {
  return (
    <section className="relative overflow-hidden bg-brand py-14 text-white sm:py-16">
      <div className="absolute inset-0 opacity-25 [background:radial-gradient(circle_at_15%_20%,#eadada,transparent_40%),radial-gradient(circle_at_85%_90%,#723838,transparent_45%)]" />
      <div className="container-ox relative">
        <nav className="flex items-center gap-1.5 text-xs text-white/70">
          <Link href="/" className="hover:text-white">
            Home
          </Link>
          <ChevronRight className="size-3" />
          <span className="text-white/90">{crumb}</span>
        </nav>
        <h1 className="mt-3 font-heading text-4xl font-semibold sm:text-5xl">{title}</h1>
      </div>
    </section>
  );
}
