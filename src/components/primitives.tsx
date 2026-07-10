import { cn } from "@/lib/utils";

export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = "center",
  className,
}: {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  align?: "center" | "left";
  className?: string;
}) {
  return (
    <div
      className={cn(
        "max-w-3xl",
        align === "center" ? "mx-auto text-center" : "text-left",
        className,
      )}
    >
      {eyebrow && (
        <p className="mb-3 text-xs font-semibold uppercase tracking-[0.3em] text-brand">
          {eyebrow}
        </p>
      )}
      <h2 className="h-section text-3xl sm:text-4xl lg:text-[2.75rem]">{title}</h2>
      {subtitle && (
        <p className="mt-4 text-base leading-relaxed text-muted-foreground sm:text-lg">
          {subtitle}
        </p>
      )}
      <div
        className={cn(
          "mt-5 h-[3px] w-16 rounded-full bg-brand",
          align === "center" && "mx-auto",
        )}
      />
    </div>
  );
}

// Image area with an on-brand gradient fallback when the photo file is pending.
export function Tile({
  img,
  ratio = "4 / 3",
  className,
  children,
}: {
  img?: string;
  ratio?: string;
  className?: string;
  children?: React.ReactNode;
}) {
  return (
    <div className={cn("relative overflow-hidden", className)} style={{ aspectRatio: ratio }}>
      <div className="absolute inset-0 tile-fallback" aria-hidden />
      {img && (
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${img})` }}
          aria-hidden
        />
      )}
      <div className="relative flex h-full w-full">{children}</div>
    </div>
  );
}
