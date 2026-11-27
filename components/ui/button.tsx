import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full text-sm font-semibold transition-[background-color,color,box-shadow,transform] duration-200 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 active:translate-y-px",
  {
    variants: {
      variant: {
        primary:
          "bg-gradient-to-r from-brand-700 to-brand-500 text-white shadow-[0_10px_24px_-12px_rgba(27,94,63,0.7)] hover:from-brand-800 hover:to-brand-600 hover:shadow-[0_14px_30px_-12px_rgba(27,94,63,0.75)]",
        secondary:
          "bg-brand-100 text-brand-800 hover:bg-brand-200 dark:bg-brand-200 dark:text-brand-900 dark:hover:bg-brand-300",
        outline:
          "border border-brand-300 bg-transparent text-brand-800 hover:bg-brand-50 dark:border-brand-300 dark:text-brand-700 dark:hover:bg-brand-100",
        ghost:
          "text-foreground/80 hover:bg-brand-50 hover:text-brand-800 dark:hover:bg-brand-100 dark:hover:text-brand-800",
        amber:
          "bg-amber-500 text-[#3a2503] shadow-[0_10px_24px_-14px_rgba(224,155,45,0.9)] hover:bg-amber-400",
        link: "text-brand-700 underline-offset-4 hover:underline dark:text-brand-600",
      },
      size: {
        sm: "h-9 px-4 text-[0.8125rem] [&_svg]:size-4",
        default: "h-11 px-6 [&_svg]:size-4",
        lg: "h-12 px-7 text-[0.9375rem] [&_svg]:size-[1.125rem]",
        icon: "size-10 [&_svg]:size-[1.125rem]",
      },
    },
    defaultVariants: {
      variant: "primary",
      size: "default",
    },
  },
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

function Button({
  className,
  variant,
  size,
  asChild = false,
  ...props
}: ButtonProps) {
  const Comp = asChild ? Slot : "button";
  return (
    <Comp
      className={cn(buttonVariants({ variant, size, className }))}
      {...props}
    />
  );
}

export { Button, buttonVariants };
