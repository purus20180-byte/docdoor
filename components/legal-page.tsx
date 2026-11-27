import { ArrowLeft } from "lucide-react";

import { BrandMark } from "@/components/brand-mark";
import { SiteFooter } from "@/components/site-footer";
import { ThemeToggle } from "@/components/theme-toggle";
import { Button } from "@/components/ui/button";

type Section = { heading: string; body: string[] };

type LegalPageProps = {
  eyebrow: string;
  title: string;
  updated: string;
  intro: string;
  sections: Section[];
};

export function LegalPage({
  eyebrow,
  title,
  updated,
  intro,
  sections,
}: LegalPageProps) {
  return (
    <>
      <header className="sticky top-0 z-50 border-b border-border bg-background/85 backdrop-blur-md">
        <div className="container-page flex h-16 items-center justify-between gap-4">
          <a href="/" className="flex items-center gap-2.5" aria-label="Divya Tech Solutions — home">
            <BrandMark className="size-9" />
            <span className="flex flex-col leading-none">
              <span className="text-[0.9375rem] font-extrabold tracking-tight text-foreground">
                Divya Tech
              </span>
              <span className="text-[0.625rem] font-semibold uppercase tracking-[0.16em] text-brand-600 dark:text-brand-500">
                Solutions
              </span>
            </span>
          </a>
          <div className="flex items-center gap-2">
            <ThemeToggle />
            <Button asChild variant="outline" size="sm">
              <a href="/">
                <ArrowLeft aria-hidden="true" />
                Back to site
              </a>
            </Button>
          </div>
        </div>
      </header>

      <main id="main" className="container-page max-w-3xl py-12 sm:py-16">
        <p className="text-[0.6875rem] font-bold uppercase tracking-[0.14em] text-brand-600 dark:text-brand-500">
          {eyebrow}
        </p>
        <h1 className="mt-2 text-3xl font-extrabold tracking-tight sm:text-4xl">
          {title}
        </h1>
        <p className="mt-2 text-xs text-muted-foreground">{updated}</p>

        <p className="mt-6 rounded-2xl border border-border bg-surface-muted p-5 text-[0.9375rem] leading-relaxed text-foreground/85">
          {intro}
        </p>

        <div className="mt-10 flex flex-col gap-8">
          {sections.map((section, index) => (
            <section key={section.heading} aria-labelledby={`s-${index}`}>
              <h2
                id={`s-${index}`}
                className="text-lg font-bold tracking-tight text-foreground"
              >
                {section.heading}
              </h2>
              <div className="mt-2.5 flex flex-col gap-2.5">
                {section.body.map((paragraph) => (
                  <p
                    key={paragraph}
                    className="text-[0.9375rem] leading-relaxed text-muted-foreground"
                  >
                    {paragraph}
                  </p>
                ))}
              </div>
            </section>
          ))}
        </div>

        <p className="mt-12 rounded-2xl border border-amber-400/40 bg-amber-100/70 p-4 text-[0.8125rem] leading-relaxed text-amber-600 dark:bg-amber-100/60">
          <strong className="font-bold">Placeholder notice:</strong> replace{" "}
          <code className="rounded bg-black/5 px-1 py-0.5 font-mono text-[0.75rem] dark:bg-white/10">
            {"{{LAST_UPDATED_DATE}}"}
          </code>
          ,{" "}
          <code className="rounded bg-black/5 px-1 py-0.5 font-mono text-[0.75rem] dark:bg-white/10">
            {"{{EMAIL}}"}
          </code>
          ,{" "}
          <code className="rounded bg-black/5 px-1 py-0.5 font-mono text-[0.75rem] dark:bg-white/10">
            {"{{PHONE}}"}
          </code>{" "}
          and{" "}
          <code className="rounded bg-black/5 px-1 py-0.5 font-mono text-[0.75rem] dark:bg-white/10">
            {"{{WHATSAPP_NUMBER}}"}
          </code>{" "}
          before publishing. Have the final wording reviewed by a lawyer.
        </p>
      </main>

      <SiteFooter />
    </>
  );
}
