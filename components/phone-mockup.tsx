import { CalendarCheck, Clock, MapPin, ShieldCheck, Timer } from "lucide-react";

import { cn } from "@/lib/utils";

function PhoneFrame({
  children,
  className,
  label,
}: {
  children: React.ReactNode;
  className?: string;
  label: string;
}) {
  return (
    <div
      role="img"
      aria-label={label}
      className={cn(
        "relative w-[16.5rem] shrink-0 rounded-[2.4rem] border border-white/10 bg-[#0f2119] p-2.5 shadow-[0_40px_80px_-40px_rgba(15,33,25,0.65)] sm:w-[17.5rem]",
        className,
      )}
    >
      <div
        aria-hidden="true"
        className="absolute left-1/2 top-2.5 z-10 h-5 w-20 -translate-x-1/2 rounded-b-2xl bg-[#0f2119]"
      />
      <div className="relative overflow-hidden rounded-[1.9rem] bg-white">
        {children}
      </div>
    </div>
  );
}

export function DocDoorPhoneMockup({ className }: { className?: string }) {
  return (
    <PhoneFrame
      className={className}
      label="DocDoor app screen showing a doctor's profile with available appointment slots and a confirm booking button"
    >
      <div className="flex flex-col gap-3 p-4 pt-7 text-[#0f2119]">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="grid size-8 place-items-center rounded-lg bg-gradient-to-br from-[#1B5E3F] to-[#2E9E6E] text-[0.6rem] font-extrabold text-white">
              DD
            </span>
            <div className="leading-tight">
              <p className="text-[0.7rem] font-bold">DocDoor</p>
              <p className="text-[0.55rem] text-[#4d6357]">Find doctors near you</p>
            </div>
          </div>
          <span className="rounded-full bg-[#e3f6ec] px-2 py-0.5 text-[0.5rem] font-bold uppercase tracking-wide text-[#1B5E3F]">
            Free
          </span>
        </div>

        <div className="rounded-xl border border-[#dcece3] bg-[#f4fbf7] p-3">
          <div className="flex items-start gap-2.5">
            <span className="grid size-9 shrink-0 place-items-center rounded-full bg-[#c6ebd9] text-[0.65rem] font-extrabold text-[#1B5E3F]">
              SM
            </span>
            <div className="min-w-0">
              <p className="truncate text-[0.72rem] font-bold">Dr. S. Mahanta</p>
              <p className="text-[0.55rem] text-[#4d6357]">General Physician</p>
              <p className="mt-1 flex items-center gap-1 text-[0.5rem] text-[#4d6357]">
                <MapPin aria-hidden="true" className="size-2.5" />
                Tinsukia · 1.2 km away
              </p>
            </div>
          </div>
          <div className="mt-2.5 flex items-center gap-1.5">
            <span className="rounded-full bg-white px-2 py-0.5 text-[0.5rem] font-semibold text-[#1B5E3F] ring-1 ring-[#c6ebd9]">
              ₹300 fee
            </span>
            <span className="rounded-full bg-white px-2 py-0.5 text-[0.5rem] font-semibold text-[#1B5E3F] ring-1 ring-[#c6ebd9]">
              Follow-up 15 days
            </span>
          </div>
        </div>

        <div>
          <p className="mb-1.5 text-[0.55rem] font-bold uppercase tracking-wide text-[#4d6357]">
            Today · Available
          </p>
          <div className="grid grid-cols-3 gap-1.5">
            {["10:15", "10:30", "10:45", "11:00", "11:15", "11:30"].map(
              (slot, index) => (
                <span
                  key={slot}
                  className={cn(
                    "rounded-lg py-1.5 text-center text-[0.55rem] font-semibold",
                    index === 1
                      ? "bg-gradient-to-r from-[#1B5E3F] to-[#2E9E6E] text-white"
                      : "bg-[#f4fbf7] text-[#1B5E3F] ring-1 ring-[#dcece3]",
                  )}
                >
                  {slot}
                </span>
              ),
            )}
          </div>
        </div>

        <div className="rounded-xl bg-[#fdf1dc] p-2.5">
          <p className="flex items-center gap-1.5 text-[0.55rem] font-bold text-[#8a5c1a]">
            <Clock aria-hidden="true" className="size-3" />
            Urgent slot available
          </p>
          <p className="mt-0.5 text-[0.5rem] leading-snug text-[#8a5c1a]/80">
            Request a visit 3–12 hours from now.
          </p>
        </div>

        <div className="rounded-xl bg-gradient-to-r from-[#1B5E3F] to-[#2E9E6E] py-2.5 text-center text-[0.65rem] font-bold text-white">
          Confirm appointment
        </div>

        <p className="flex items-center justify-center gap-1 text-[0.5rem] text-[#4d6357]">
          <ShieldCheck aria-hidden="true" className="size-2.5" />
          No commission · Pay at the clinic
        </p>
      </div>
    </PhoneFrame>
  );
}

export function FocusPhoneMockup({ className }: { className?: string }) {
  return (
    <PhoneFrame
      className={className}
      label="Focus app screen showing a running focus session timer with a blocked app notice"
    >
      <div className="flex flex-col gap-3 bg-[#0b1a13] p-4 pt-7 text-white">
        <div className="flex items-center justify-between">
          <p className="text-[0.7rem] font-bold">Focus</p>
          <span className="rounded-full bg-white/10 px-2 py-0.5 text-[0.5rem] font-semibold text-[#8ed6b4]">
            Session 2 of 4
          </span>
        </div>

        <div className="relative mx-auto mt-1 grid size-36 place-items-center">
          <svg viewBox="0 0 120 120" className="absolute inset-0 size-full -rotate-90">
            <circle
              cx="60"
              cy="60"
              r="52"
              fill="none"
              stroke="rgba(255,255,255,0.12)"
              strokeWidth="8"
            />
            <circle
              cx="60"
              cy="60"
              r="52"
              fill="none"
              stroke="#4FB98A"
              strokeWidth="8"
              strokeLinecap="round"
              strokeDasharray="327"
              strokeDashoffset="98"
            />
          </svg>
          <div className="text-center">
            <p className="text-2xl font-extrabold tabular-nums tracking-tight">
              18:42
            </p>
            <p className="text-[0.5rem] uppercase tracking-[0.16em] text-white/50">
              Focus remaining
            </p>
          </div>
        </div>

        <div className="rounded-xl bg-white/[0.06] p-2.5">
          <p className="flex items-center gap-1.5 text-[0.55rem] font-bold text-[#8ed6b4]">
            <Timer aria-hidden="true" className="size-3" />
            On-screen timer active
          </p>
          <p className="mt-0.5 text-[0.5rem] leading-snug text-white/60">
            Instagram · 12 of 20 min used today
          </p>
          <div className="mt-1.5 h-1 overflow-hidden rounded-full bg-white/10">
            <div className="h-full w-3/5 rounded-full bg-[#F0B455]" />
          </div>
        </div>

        <div className="rounded-xl border border-white/10 bg-white/[0.04] p-2.5">
          <p className="text-[0.55rem] font-bold text-white/85">
            Blocked during focus
          </p>
          <div className="mt-1.5 flex gap-1.5">
            {["Reels", "Shorts", "Games"].map((item) => (
              <span
                key={item}
                className="rounded-md bg-white/[0.07] px-1.5 py-1 text-[0.45rem] font-medium text-white/50 line-through"
              >
                {item}
              </span>
            ))}
          </div>
        </div>

        <div className="mt-auto flex items-center justify-center gap-1.5 rounded-xl bg-[#2E9E6E] py-2.5 text-[0.65rem] font-bold text-[#08130e]">
          <CalendarCheck aria-hidden="true" className="size-3.5" />
          Start next break
        </div>
      </div>
    </PhoneFrame>
  );
}
