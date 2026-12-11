"use client";

import { cva, type VariantProps } from "class-variance-authority";
import * as React from "react";

import { cn } from "@/utils/css";

// Photo Sharing V2 button: pill radius, S/L padding, S medium label.
// Edges are zero-width in this theme, so variants differ by fill only.
// Below `sm` the side padding steps down to M so a row of actions fits
// on a phone.
const buttonVariants = cva(
  [
    "inline-flex items-center justify-center gap-xs whitespace-nowrap rounded-full px-m py-s text-s font-medium sm:px-l",
    "transition-[background-color,color,box-shadow,transform]",
    "hover:shadow-s motion-safe:active:translate-y-press",
    "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus",
    "disabled:pointer-events-none disabled:bg-neutral-3 disabled:text-neutral-6",
    "[&_svg]:size-4 [&_svg]:shrink-0",
  ],
  {
    variants: {
      variant: {
        primary: "bg-color-1 text-on-primary",
        secondary: "bg-color-1-transparent text-neutral-10",
        ghost: "bg-transparent text-neutral-10 hover:bg-neutral-3-transparent",
      },
    },
    defaultVariants: {
      variant: "primary",
    },
  },
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, type = "button", ...props }, ref) => (
    <button
      ref={ref}
      type={type}
      className={cn(buttonVariants({ variant }), className)}
      {...props}
    />
  ),
);
Button.displayName = "Button";

export { Button, buttonVariants };
