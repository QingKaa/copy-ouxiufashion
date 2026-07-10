import Image from "next/image";
import { Mail, Phone } from "lucide-react";
import { NAV, PRODUCT_CATEGORIES, KEY_OFFICES } from "@/lib/content";

export function SiteFooter() {
  const year = 2025;
  const office = KEY_OFFICES[0];

  return (
    <footer className="bg-[#2f1d19] text-white/80">
      <div className="container-ox grid gap-10 py-16 sm:grid-cols-2 lg:grid-cols-4">
        {/* brand */}
        <div>
          <div className="inline-flex rounded-md bg-white px-3 py-2">
            <Image src="/images/hero-banner.png" alt="OuXiu" width={150} height={42} className="h-9 w-auto" />
          </div>
          <p className="mt-4 text-sm leading-relaxed text-white/60">
            China &amp; Bangladesh dual-production apparel manufacturer — lingerie, athleisure,
            fashion wear and accessories.
          </p>
        </div>

        {/* products */}
        <nav>
          <h3 className="font-heading text-lg text-white">Products</h3>
          <ul className="mt-4 space-y-2.5 text-sm">
            {PRODUCT_CATEGORIES.map((c) => (
              <li key={c.name}>
                <a href={c.href} className="text-white/60 transition-colors hover:text-blush">
                  {c.name}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        {/* company */}
        <nav>
          <h3 className="font-heading text-lg text-white">Company</h3>
          <ul className="mt-4 space-y-2.5 text-sm">
            {NAV.map((n) => (
              <li key={n.label}>
                <a href={n.href} className="text-white/60 transition-colors hover:text-blush">
                  {n.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        {/* contact */}
        <div>
          <h3 className="font-heading text-lg text-white">Contact</h3>
          <p className="mt-4 text-sm text-white/60">{office.title}</p>
          <ul className="mt-3 space-y-2.5 text-sm">
            <li className="flex items-center gap-2">
              <Phone className="size-4 text-blush" />
              <a href={`tel:${office.phone?.replace(/\s+/g, "")}`} className="hover:text-blush">
                {office.phone}
              </a>
            </li>
            <li className="flex items-center gap-2">
              <Mail className="size-4 text-blush" />
              <a href={`mailto:${office.email}`} className="break-all hover:text-blush">
                {office.email}
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container-ox flex flex-col items-center justify-between gap-2 py-5 text-xs text-white/50 sm:flex-row">
          <p>© {year} OuXiu Fashion. All rights reserved.</p>
          <p>Bringing Your Vision To Life</p>
        </div>
      </div>
    </footer>
  );
}
