"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ChevronDown, Menu, X } from "lucide-react";
import { NAV } from "@/lib/content";
import { cn } from "@/lib/utils";

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "sticky top-0 z-50 w-full bg-white transition-shadow duration-300",
        scrolled ? "shadow-[0_2px_18px_rgba(107,58,43,0.10)]" : "shadow-none",
      )}
    >
      <div className="border-b border-[#efe7e7]">
        <div className="container-ox flex h-[78px] items-center justify-between gap-4">
          {/* logo */}
          <Link href="/" className="flex shrink-0 items-center" aria-label="OuXiu home">
            <Image
              src="/images/hero-banner.png"
              alt="OuXiu"
              width={168}
              height={48}
              priority
              className="h-[42px] w-auto"
            />
          </Link>

          {/* desktop nav */}
          <nav className="hidden items-center gap-9 lg:flex">
            {NAV.map((item) => (
              <div key={item.label} className="group relative">
                <a
                  href={item.href}
                  className="flex items-center gap-1 py-2 text-[15px] font-medium text-foreground transition-colors group-hover:text-brand"
                >
                  {item.label}
                  {item.children && <ChevronDown className="size-4 opacity-70 transition-transform group-hover:rotate-180" />}
                </a>
                {item.children && (
                  <div className="invisible absolute left-1/2 top-full z-50 min-w-[200px] -translate-x-1/2 translate-y-1 pt-2 opacity-0 transition-all duration-200 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100">
                    <div className="overflow-hidden rounded-md border border-[#efe7e7] bg-white py-2 shadow-lg">
                      {item.children.map((c) => (
                        <a
                          key={c.label}
                          href={c.href}
                          className="block px-5 py-2.5 text-sm text-foreground transition-colors hover:bg-blush hover:text-brand"
                        >
                          {c.label}
                        </a>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ))}
          </nav>

          {/* mobile toggle */}
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            className="inline-flex size-10 items-center justify-center text-brand lg:hidden"
            aria-label="Toggle menu"
            aria-expanded={open}
          >
            {open ? <X className="size-6" /> : <Menu className="size-6" />}
          </button>
        </div>
      </div>

      {/* mobile menu */}
      {open && (
        <div className="border-b border-[#efe7e7] bg-white lg:hidden">
          <nav className="container-ox flex flex-col py-3">
            {NAV.map((item) => (
              <div key={item.label} className="border-b border-[#f4eeee] last:border-0">
                <a
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="flex items-center justify-between py-3 text-[15px] font-medium text-foreground"
                >
                  {item.label}
                  {item.children && <ChevronDown className="size-4 opacity-60" />}
                </a>
                {item.children && (
                  <div className="pb-2 pl-3">
                    {item.children.map((c) => (
                      <a
                        key={c.label}
                        href={c.href}
                        onClick={() => setOpen(false)}
                        className="block py-2 text-sm text-muted-foreground"
                      >
                        {c.label}
                      </a>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
