import { ArrowLeft } from "lucide-react";

import { BrandMark } from "@/components/brand-mark";
import { SiteFooter } from "@/components/site-footer";
import { ThemeToggle } from "@/components/theme-toggle";
import { Button } from "@/components/ui/button";
import { legalLinks } from "@/lib/site";

type Section = {
  heading: string;
  body?: string[];
  /** Optional sub-groups, e.g. per-role lists. */
  groups?: { label: string; items: string[] }[];
  /** Optional callout rendered after the body. */
  note?: { tone: "info" | "warn"; text: string };
};

type LegalPageProps = {
  eyebrow: string;
  title: string;
  subtitle?: string;
  updated: string;
  intro: string;
  sections: Section[];
  contactEmail: string;
  currentPath: string;
};

export function LegalPage({
  eyebrow,
  title,
  subtitle,
  updated,
  intro,
  sections,
  contactEmail,
  currentPath,
}: LegalPageProps) {
  const related = legalLinks.filter((link) => link.href !== currentPath);

  return (
    <>
      <header className="sticky top-0 z-50 border-b border-border bg-background/85 backdrop-blur-md">
        <div className="container-page flex h-16 items-center justify-between gap-4">
          <a
            href="/"
            className="flex items-center gap-2.5"
            aria-label="Divya Tech Solutions — home"
          >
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
        {subtitle ? (
          <p className="mt-1.5 text-base font-semibold text-brand-700 dark:text-brand-600">
            {subtitle}
          </p>
        ) : null}
        <p className="mt-2 text-xs text-muted-foreground">{updated}</p>

        <p className="mt-6 rounded-2xl border border-border bg-surface-muted p-5 text-[0.9375rem] leading-relaxed text-foreground/85">
          {intro}
        </p>

        <div className="mt-10 flex flex-col gap-9">
          {sections.map((section, index) => (
            <section key={section.heading} aria-labelledby={`s-${index}`}>
              <h2
                id={`s-${index}`}
                className="text-lg font-bold tracking-tight text-foreground"
              >
                {section.heading}
              </h2>

              {section.body ? (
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
              ) : null}

              {section.groups ? (
                <div className="mt-3 flex flex-col gap-4">
                  {section.groups.map((group) => (
                    <div key={group.label}>
                      <h3 className="text-[0.8125rem] font-bold uppercase tracking-[0.1em] text-brand-700 dark:text-brand-600">
                        {group.label}
                      </h3>
                      <ul className="mt-2 flex list-disc flex-col gap-1.5 pl-5">
                        {group.items.map((item) => (
                          <li
                            key={item}
                            className="text-[0.9375rem] leading-relaxed text-muted-foreground"
                          >
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              ) : null}

              {section.note ? (
                <p
                  className={
                    section.note.tone === "warn"
                      ? "mt-3 rounded-xl border border-amber-400/40 bg-amber-100/70 p-3.5 text-[0.875rem] leading-relaxed text-amber-600 dark:bg-amber-100/60"
                      : "mt-3 rounded-xl border border-brand-200 bg-brand-50 p-3.5 text-[0.875rem] leading-relaxed text-brand-800 dark:border-brand-300 dark:bg-brand-100 dark:text-brand-800"
                  }
                >
                  {section.note.text}
                </p>
              ) : null}
            </section>
          ))}
        </div>

        <div className="mt-12 rounded-2xl bg-gradient-to-br from-brand-700 to-brand-500 p-6 text-white">
          <h2 className="text-lg font-bold">Contact us</h2>
          <p className="mt-1.5 text-[0.875rem] leading-relaxed text-white/80">
            Questions about this policy? Email us and we'll respond within 5
            business days.
          </p>
          <a
            href={`mailto:${contactEmail}`}
            className="mt-4 inline-flex rounded-full bg-white px-5 py-2.5 text-[0.875rem] font-bold text-brand-800 transition-opacity hover:opacity-90"
          >
            {contactEmail}
          </a>
        </div>

        <nav aria-label="Related legal pages" className="mt-8">
          <h2 className="text-[0.6875rem] font-bold uppercase tracking-[0.14em] text-muted-foreground">
            Related
          </h2>
          <ul className="mt-3 flex flex-wrap gap-2">
            {related.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="inline-flex rounded-full border border-border bg-surface px-3.5 py-1.5 text-[0.8125rem] font-medium text-foreground/80 transition-colors hover:border-brand-300 hover:text-brand-700 dark:hover:text-brand-600"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </main>

      <SiteFooter />
    </>
  );
}
