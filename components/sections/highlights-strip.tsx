import { BadgeIndianRupee, Gift, PhoneCall, Stethoscope } from "lucide-react";

const highlights = [
  { icon: Gift, label: "Free forever for patients & doctors" },
  { icon: BadgeIndianRupee, label: "Zero commission" },
  { icon: PhoneCall, label: "Works with your existing phone bookings" },
  { icon: Stethoscope, label: "Built for Indian clinics" },
];

export function HighlightsStrip() {
  return (
    <section
      aria-label="Key highlights"
      className="border-b border-border bg-brand-700 py-4 text-white dark:bg-brand-800"
    >
      <div className="marquee relative overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 z-10 w-12 bg-gradient-to-r from-brand-700 to-transparent dark:from-brand-800"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 z-10 w-12 bg-gradient-to-l from-brand-700 to-transparent dark:from-brand-800"
        />
        <ul className="marquee-track flex w-max items-center gap-10 pr-10">
          {[0, 1].map((copy) => (
            <li key={copy} className="flex items-center gap-10" aria-hidden={copy === 1}>
              {highlights.map(({ icon: Icon, label }) => (
                <span
                  key={label}
                  className="flex shrink-0 items-center gap-2.5 text-[0.8125rem] font-semibold tracking-wide text-white/90"
                >
                  <Icon aria-hidden="true" className="size-4 text-brand-300" />
                  {label}
                  <span aria-hidden="true" className="ml-6 size-1 rounded-full bg-white/30" />
                </span>
              ))}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
