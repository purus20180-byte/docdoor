import { Hourglass, ShieldBan, Timer, TimerReset } from "lucide-react";

import { FocusPhoneMockup } from "@/components/phone-mockup";
import { PlayStoreButton } from "@/components/play-store-button";
import { Reveal } from "@/components/reveal";
import { Badge } from "@/components/ui/badge";
import { site } from "@/lib/site";

const features = [
  {
    icon: Hourglass,
    title: "Daily app limits",
    body: "Apps are restricted once they cross your daily time limit — so a five-minute scroll doesn't become an hour.",
  },
  {
    icon: ShieldBan,
    title: "Focus mode",
    body: "Distracting apps are blocked from opening during focus periods. You decide which ones, and when.",
  },
  {
    icon: TimerReset,
    title: "Pomodoro cycles",
    body: "Structured work/break cycles for working professionals who need to get through a real to-do list.",
  },
  {
    icon: Timer,
    title: "On-screen timer reminders",
    body: "A visible timer while using an app, plus an app blocker after a set time, so you don't lose track and forget what you meant to do.",
  },
];

export function FocusProduct() {
  return (
    <section
      id="focus"
      aria-labelledby="focus-heading"
      className="scroll-mt-24 overflow-hidden bg-[#08130e] py-16 text-white sm:py-20 lg:py-24"
    >
      <div className="container-page grid items-center gap-12 lg:grid-cols-[0.95fr_1.05fr] lg:gap-16">
        <div className="order-2 flex justify-center lg:order-1 lg:justify-start">
          <div className="relative">
            <div
              aria-hidden="true"
              className="absolute inset-0 -z-10 rounded-full bg-brand-500/20 blur-3xl"
            />
            <FocusPhoneMockup className="rotate-[2deg] transition-transform duration-500 hover:rotate-0" />
          </div>
        </div>

        <div className="order-1 lg:order-2">
          <Badge
            variant="outline"
            className="border-white/20 bg-white/5 text-brand-300"
          >
            Our second app
          </Badge>

          <h2
            id="focus-heading"
            className="mt-4 text-[1.75rem] font-extrabold leading-[1.15] sm:text-4xl lg:text-[2.5rem]"
          >
            Focus:{" "}
            <span className="bg-gradient-to-r from-brand-300 to-brand-500 bg-clip-text text-transparent">
              Reclaim Your Time
            </span>
          </h2>

          <p className="mt-3 text-lg font-semibold text-brand-300">
            Take back control of your screen time.
          </p>

          <p className="mt-4 max-w-xl text-[0.9375rem] leading-relaxed text-white/65">
            Built for students, shopkeepers and working professionals who open
            their phone for one thing and look up forty minutes later. Focus
            keeps the promise you made to yourself.
          </p>

          <ul className="mt-8 grid gap-3 sm:grid-cols-2">
            {features.map(({ icon: Icon, title, body }, index) => (
              <li key={title}>
                <Reveal delay={index * 60}>
                  <div className="h-full rounded-2xl border border-white/10 bg-white/[0.04] p-4 transition-colors duration-300 hover:border-brand-400/40 hover:bg-white/[0.07]">
                    <span className="inline-flex size-9 items-center justify-center rounded-lg bg-brand-500/15 text-brand-300">
                      <Icon aria-hidden="true" className="size-[1.05rem]" />
                    </span>
                    <h3 className="mt-3 text-[0.9375rem] font-bold">{title}</h3>
                    <p className="mt-1.5 text-[0.8125rem] leading-relaxed text-white/60">
                      {body}
                    </p>
                  </div>
                </Reveal>
              </li>
            ))}
          </ul>

          <div className="mt-8">
            <PlayStoreButton
              href={site.focusPlayStoreUrl}
              appName="Focus: Reclaim Your Time"
              variant="light"
              className="w-full justify-center border-white/15 bg-white text-[#0f2119] hover:bg-white/90 sm:w-auto"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
