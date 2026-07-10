"use client";

import { useState } from "react";
import { Send, CheckCircle2 } from "lucide-react";

const FIELDS = [
  { name: "name", label: "Your Name", type: "text", placeholder: "Full name", required: true },
  { name: "email", label: "Your Email", type: "email", placeholder: "you@company.com", required: true },
  { name: "phone", label: "Your Phone", type: "tel", placeholder: "+1 555 000 0000", required: false },
] as const;

export function CtaFormSection() {
  const [sent, setSent] = useState(false);

  return (
    <section className="relative overflow-hidden bg-deep py-20 text-white sm:py-28">
      <div className="absolute inset-0 opacity-20 [background:radial-gradient(circle_at_20%_20%,#eadada,transparent_45%),radial-gradient(circle_at_80%_80%,#723838,transparent_45%)]" />
      <div className="container-ox relative">
        <div className="mx-auto max-w-2xl text-center">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.3em] text-blush">
            Start a Project
          </p>
          <h2 className="font-heading text-3xl text-white sm:text-4xl lg:text-5xl">
            Let&apos;s Create Together
          </h2>
          <p className="mt-4 text-white/70">
            Tell us about your collection — we&apos;ll come back with a sampling plan and quote.
          </p>
        </div>

        <div className="mx-auto mt-10 max-w-2xl rounded-2xl bg-white/95 p-6 text-foreground shadow-2xl sm:p-9">
          {sent ? (
            <div className="flex flex-col items-center gap-3 py-10 text-center">
              <CheckCircle2 className="size-12 text-brand" />
              <p className="text-lg font-semibold text-wine">Thank you — message received!</p>
              <p className="text-sm text-muted-foreground">
                This is a demo form; no data was sent. We&apos;ll be in touch soon.
              </p>
            </div>
          ) : (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                setSent(true);
              }}
              className="grid gap-5"
            >
              <div className="grid gap-5 sm:grid-cols-2">
                {FIELDS.map((f) => (
                  <label key={f.name} className="block">
                    <span className="mb-1.5 block text-sm font-medium text-foreground">
                      {f.label}
                    </span>
                    <input
                      type={f.type}
                      name={f.name}
                      required={f.required}
                      placeholder={f.placeholder}
                      className="w-full rounded-lg border border-border bg-background px-4 py-3 text-sm outline-none transition-colors focus:border-brand focus:ring-2 focus:ring-brand/20"
                    />
                  </label>
                ))}
              </div>
              <label className="block">
                <span className="mb-1.5 block text-sm font-medium text-foreground">
                  Your message <span className="text-muted-foreground">(optional)</span>
                </span>
                <textarea
                  name="message"
                  rows={4}
                  placeholder="Tell us about your product, target market, quantities..."
                  className="w-full resize-none rounded-lg border border-border bg-background px-4 py-3 text-sm outline-none transition-colors focus:border-brand focus:ring-2 focus:ring-brand/20"
                />
              </label>
              <button
                type="submit"
                className="btn-brand w-full justify-center gap-2 py-3.5"
              >
                Send Message
                <Send className="size-4" />
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
