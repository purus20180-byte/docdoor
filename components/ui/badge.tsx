import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-semibold leading-none",
  {
    variants: {
      variant: {
        brand:
          "border-brand-200 bg-brand-50 text-brand-800 dark:border-brand-300 dark:bg-brand-100 dark:text-brand-800",
        solid:
          "border-transparent bg-brand-700 text-white dark:bg-brand-500 dark:text-brand-900",
        amber:
          "border-amber-400/50 bg-amber-100 text-amber-600 dark:border-amber-400/40 dark:bg-amber-100 dark:text-amber-600",
        outline: "border-border bg-transparent text-muted-foreground",
      },
    },
    defaultVariants: { variant: "brand" },
  },
);

function Badge({
  className,
  variant,
  ...props
}: React.ComponentProps<"span"> & VariantProps<typeof badgeVariants>) {
  return (
    <span className={cn(badgeVariants({ variant }), className)} {...props} />
  );
}

export { Badge, badgeVariants };
