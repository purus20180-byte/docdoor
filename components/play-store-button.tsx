import { GooglePlayIcon } from "@/components/google-play-icon";
import { cn } from "@/lib/utils";

type PlayStoreButtonProps = {
  href: string;
  appName: string;
  className?: string;
  variant?: "dark" | "light";
};

export function PlayStoreButton({
  href,
  appName,
  className,
  variant = "dark",
}: PlayStoreButtonProps) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={cn(
        "group inline-flex items-center gap-3 rounded-2xl px-5 py-3 transition-transform duration-200 hover:-translate-y-0.5",
        variant === "dark"
          ? "bg-[#0f2119] text-white shadow-[0_12px_28px_-16px_rgba(15,33,25,0.9)] hover:bg-[#163024]"
          : "border border-border bg-surface text-foreground shadow-soft hover:border-brand-300",
        className,
      )}
    >
      <GooglePlayIcon
        className={cn(
          "size-6 shrink-0",
          variant === "dark" ? "text-brand-300" : "text-brand-600",
        )}
      />
      <span className="flex flex-col text-left leading-tight">
        <span className="text-[0.625rem] font-medium uppercase tracking-[0.14em] opacity-70">
          Get it on
        </span>
        <span className="text-sm font-bold">Google Play</span>
      </span>
      <span className="sr-only">— {appName}</span>
    </a>
  );
}
