import { cn } from "@/lib/utils";

/**
 * Divya Tech Solutions mark: an open door with a leaf growing out of it —
 * "a second, always-open door" for clinics.
 */
export function BrandMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 40 40"
      role="img"
      aria-label="Divya Tech Solutions logo"
      className={cn("size-9", className)}
    >
      <defs>
        <linearGradient id="dts-mark" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#1B5E3F" />
          <stop offset="100%" stopColor="#2E9E6E" />
        </linearGradient>
      </defs>
      <rect width="40" height="40" rx="11" fill="url(#dts-mark)" />
      <path
        d="M13 28.5V13.2c0-.7.5-1.2 1.2-1.2h7.1c.7 0 1.2.5 1.2 1.2v15.3"
        fill="none"
        stroke="#ffffff"
        strokeWidth="2.1"
        strokeLinecap="round"
        strokeLinejoin="round"
        opacity="0.95"
      />
      <path
        d="M10.6 28.6h18.8"
        stroke="#ffffff"
        strokeWidth="2.1"
        strokeLinecap="round"
        opacity="0.95"
      />
      <path
        d="M24.4 20.6c3.4-.4 5.6-2.4 6-5.8-3.4.3-5.6 2.3-6 5.8Z"
        fill="#F0B455"
      />
      <path
        d="M24.4 20.6c1.1-1.6 2.6-2.9 4.4-3.7"
        stroke="#1B5E3F"
        strokeWidth="1.1"
        strokeLinecap="round"
        opacity="0.55"
      />
    </svg>
  );
}
