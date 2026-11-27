import { cn } from "@/lib/utils";

/**
 * Simplified, generic "play" mark used next to Play Store links.
 * Intentionally not a reproduction of the Google Play trademark.
 */
export function GooglePlayIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      focusable="false"
      className={cn("size-5", className)}
      fill="none"
    >
      <path
        d="M4.2 2.6a1.4 1.4 0 0 0-.7 1.24v16.32c0 .52.27.98.7 1.24l9.1-9.4-9.1-9.4Z"
        fill="currentColor"
        opacity="0.55"
      />
      <path
        d="M16.9 8.1 6.1 1.9a1.4 1.4 0 0 0-1.4 0l9.1 9.4 3.1-3.2Z"
        fill="currentColor"
        opacity="0.8"
      />
      <path
        d="M16.9 15.9 13.8 12.7l-9.1 9.4c.44.25.98.25 1.42 0l10.78-6.2Z"
        fill="currentColor"
        opacity="0.8"
      />
      <path
        d="M20.4 10.9 16.9 8.1l-3.1 3.2 3.1 3.2 3.5-1.9a1.4 1.4 0 0 0 0-2.5Z"
        fill="currentColor"
      />
    </svg>
  );
}
