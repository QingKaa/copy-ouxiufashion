"use client";

import { useState } from "react";
import { Tile } from "@/components/primitives";
import { cn } from "@/lib/utils";

export function ProductGallery({
  images,
  name,
}: {
  images: string[];
  name: string;
}) {
  const [active, setActive] = useState(0);
  const safe = images.length ? images : [""];

  return (
    <div className="flex flex-col-reverse gap-3 sm:flex-row">
      {/* thumbnails */}
      {safe.length > 1 && (
        <div className="flex gap-3 sm:flex-col">
          {safe.map((im, i) => (
            <button
              key={i}
              type="button"
              onClick={() => setActive(i)}
              aria-label={`View image ${i + 1}`}
              className={cn(
                "relative size-20 shrink-0 overflow-hidden rounded-lg ring-2 transition-all",
                active === i ? "ring-brand" : "ring-transparent hover:ring-brand/40",
              )}
            >
              <Tile img={im} ratio="1 / 1" className="!absolute inset-0" />
            </button>
          ))}
        </div>
      )}
      {/* main */}
      <div className="relative flex-1 overflow-hidden rounded-2xl ring-1 ring-[#efe0e0]">
        <Tile img={safe[active]} ratio="1 / 1">
          <span className="m-auto font-heading text-2xl text-wine/30">{name}</span>
        </Tile>
      </div>
    </div>
  );
}
