import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 font-semibold text-base transition-all duration-300 ease-[var(--ease-tesla)] disabled:opacity-50 disabled:pointer-events-none whitespace-nowrap",
  {
    variants: {
      variant: {
        primary:
          "bg-brand-frost text-ink hover:bg-[#92c3df] hover:scale-[1.01]",
        secondaryDark:
          "bg-transparent text-ink-on-dark border border-ink-on-dark/60 hover:bg-ink-on-dark/10",
        secondaryLight:
          "bg-canvas text-brand-navy border border-hairline hover:border-brand-steel",
        ghostLink:
          "text-brand-steel hover:underline underline-offset-4 px-0 py-0",
        whatsapp: "bg-wa text-white hover:opacity-90",
      },
      size: {
        md: "h-[52px] px-7 rounded-[4px]",
        sm: "h-10 px-5 text-sm rounded-[4px]",
        link: "h-auto",
      },
    },
    defaultVariants: {
      variant: "primary",
      size: "md",
    },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";
    return (
      <Comp
        className={cn(buttonVariants({ variant, size }), className)}
        ref={ref}
        {...props}
      />
    );
  }
);
Button.displayName = "Button";

export { Button, buttonVariants };
