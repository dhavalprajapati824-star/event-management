import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full text-sm font-medium font-heading transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ep-gold focus-visible:ring-offset-2 focus-visible:ring-offset-ep-navy disabled:pointer-events-none disabled:opacity-50",
  {
    variants: {
      variant: {
        gold: "bg-gradient-to-r from-ep-gold to-ep-gold-deep text-ep-navy shadow-[0_8px_30px_-8px_rgba(245,158,11,0.6)] hover:shadow-[0_12px_40px_-8px_rgba(245,158,11,0.8)] hover:-translate-y-0.5",
        purple: "bg-gradient-to-r from-ep-purple to-ep-purple-glow text-white shadow-[0_8px_30px_-8px_rgba(109,40,217,0.6)] hover:shadow-[0_12px_40px_-8px_rgba(109,40,217,0.8)] hover:-translate-y-0.5",
        outline: "border border-white/20 text-white hover:border-ep-gold/60 hover:bg-white/5",
        ghost: "text-white/80 hover:text-white hover:bg-white/10",
        glass: "ep-glass text-white hover:border-ep-gold/40",
      },
      size: {
        default: "h-12 px-6",
        sm: "h-10 px-4 text-sm",
        lg: "h-14 px-8 text-base",
        icon: "h-11 w-11",
      },
    },
    defaultVariants: {
      variant: "gold",
      size: "default",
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
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    );
  }
);
Button.displayName = "Button";

export { Button, buttonVariants };
