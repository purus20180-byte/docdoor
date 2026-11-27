import { ArrowRight, BadgeCheck, CalendarClock, IndianRupee, PlayCircle } from "lucide-react";

import { DocDoorPhoneMockup } from "@/components/phone-mockup";
import { PlayStoreButton } from "@/components/play-store-button";
import { Button } from "@/components/ui/button";
import { site } from "@/lib/site";

const badges = [
  { icon: BadgeCheck, label: "Free for doctors & patients" },
  { icon: IndianRupee, label: "No commission" },
  { icon: CalendarClock, label: "Available on Google Play" },
];

export function Hero() {
  return (
    <section
      id="top"
      aria-labelledby="hero-heading"
      className="relative overflow-hidden"
    >
      {/* soft brand wash */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(120%_90%_at_15%_-10%,var(--brand-100)_0%,transparent_55%),radial-gradient(90%_70%_at_100%_0%,var(--brand-50)_0%,transparent_60%)] dark:bg-[radial-gradient(120%_90%_at_15%_-10%,var(--brand-100)_0%,transparent_55%),radial-gradient(90%_70%_at_100%_0%,var(--brand-50)_0%,transparent_60%)]"
      />
      <div
        aria-hidden="true"
        className="grid-backdrop pointer-events-none absolute inset-x-0 top-0 -z-10 h-64 opacity-40 [mask-image:linear-gradient(to_bottom,black,transparent)]"
      />

      <div className="container-page grid items-center gap-12 pb-16 pt-10 sm:pt-14 lg:grid-cols-[1.05fr_0.95fr] lg:gap-10 lg:pb-24 lg:pt-16">
        <div className="flex flex-col items-start">
          <p className="inline-flex items-center gap-2 rounded-full border border-brand-200 bg-white/70 px-3.5 py-1.5 text-[0.6875rem] font-bold uppercase tracking-[0.14em] text-brand-700 shadow-soft backdrop-blur dark:border-brand-300 dark:bg-brand-100/60 dark:text-brand-800">
            <span aria-hidden="true" className="relative flex size-2">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-brand-500 opacity-60" />
              <span className="relative inline-flex size-2 rounded-full bg-brand-500" />
            </span>
            DocDoor · Live on Google Play
          </p>

          <h1
            id="hero-heading"
            className="mt-5 text-[2.15rem] font-extrabold leading-[1.08] tracking-[-0.03em] text-foreground sm:text-5xl lg:text-[3.4rem]"
          >
            Never lose a patient to a{" "}
            <span className="text-gradient">missed call</span> again.
          </h1>

          <p className="mt-5 max-w-xl text-[0.9375rem] leading-relaxed text-muted-foreground sm:text-[1.0625rem]">
            DocDoor gives every clinic a second, always-open door. Patients book
            online any time, day or night, while your phone and WhatsApp bookings
            keep working exactly as they do today.
          </p>

          <ul className="mt-6 flex flex-wrap gap-2">
            {badges.map(({ icon: Icon, label }) => (
              <li
                key={label}
                className="inline-flex items-center gap-1.5 rounded-full border border-border bg-surface px-3 py-1.5 text-xs font-semibold text-foreground/80 shadow-soft"
              >
                <Icon
                  aria-hidden="true"
                  className="size-3.5 text-brand-600 dark:text-brand-500"
                />
                {label}
              </li>
            ))}
          </ul>

          <div className="mt-8 flex w-full flex-col gap-3 sm:flex-row sm:items-center">
            <PlayStoreButton
              href={site.docdoorPlayStoreUrl}
              appName="DocDoor"
              className="w-full justify-center sm:w-auto"
            />
            <Button
              asChild
              variant="outline"
              size="lg"
              className="w-full sm:w-auto"
            >
              <a href="#how-it-works">
                <PlayCircle aria-hidden="true" />
                See how it works
              </a>
            </Button>
          </div>

          <p className="mt-5 flex items-center gap-1.5 text-xs text-muted-foreground">
            <ArrowRight aria-hidden="true" className="size-3.5 text-brand-500" />
            Works alongside your existing phone and WhatsApp bookings.
          </p>
        </div>

        <div className="relative flex justify-center lg:justify-end">
          <div
            aria-hidden="true"
            className="absolute inset-x-6 bottom-4 top-10 -z-10 rounded-[3rem] bg-gradient-to-br from-brand-200/70 via-brand-100/50 to-transparent blur-2xl dark:from-brand-200/40 dark:via-brand-100/20"
          />
          <DocDoorPhoneMockup className="rotate-[-2deg] transition-transform duration-500 hover:rotate-0" />
        </div>
      </div>
    </section>
  );
}
