import { cn } from "@/lib/utils";

type SectionHeadingProps = {
  eyebrow?: string;
  title: React.ReactNode;
  description?: React.ReactNode;
  align?: "left" | "center";
  className?: string;
  tone?: "default" | "inverse";
};

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  className,
  tone = "default",
}: SectionHeadingProps) {
  return (
    <div
      className={cn(
        "flex flex-col gap-4",
        align === "center" && "items-center text-center",
        className,
      )}
    >
      {eyebrow ? (
        <span
          className={cn(
            "inline-flex w-fit items-center gap-2 rounded-full border px-3.5 py-1.5 text-[0.6875rem] font-bold uppercase tracking-[0.14em]",
            tone === "inverse"
              ? "border-white/20 bg-white/10 text-brand-200"
              : "border-brand-200 bg-brand-50 text-brand-700 dark:border-brand-300 dark:bg-brand-100 dark:text-brand-800",
          )}
        >
          <span
            aria-hidden="true"
            className={cn(
              "size-1.5 rounded-full",
              tone === "inverse" ? "bg-brand-300" : "bg-brand-500",
            )}
          />
          {eyebrow}
        </span>
      ) : null}

      <h2
        className={cn(
          "max-w-2xl text-[1.75rem] font-extrabold leading-[1.15] sm:text-4xl lg:text-[2.6rem]",
          tone === "inverse" ? "text-white" : "text-foreground",
        )}
      >
        {title}
      </h2>

      {description ? (
        <p
          className={cn(
            "max-w-2xl text-[0.9375rem] leading-relaxed sm:text-base",
            tone === "inverse" ? "text-white/70" : "text-muted-foreground",
          )}
        >
          {description}
        </p>
      ) : null}
    </div>
  );
}
