import { cn } from "@/lib/utils";
import { ButtonHTMLAttributes, forwardRef } from "react";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "default" | "hero" | "pricing" | "ghost";
  size?: "sm" | "md" | "lg";
}

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "default", size = "md", ...props }, ref) => {
    const baseClasses = "inline-flex items-center justify-center rounded-lg font-medium transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50";
    
    const variants = {
      default: "bg-primary text-primary-foreground hover:opacity-90 shadow-neon",
      hero: "bg-gradient-primary text-primary-foreground hover:scale-105 hover:shadow-cyan-glow border border-primary/20",
      pricing: "bg-gradient-secondary text-secondary-foreground hover:scale-105 hover:shadow-pink-glow border border-accent/20",
      ghost: "hover:bg-muted hover:text-foreground border border-border hover:border-primary/50",
    };

    const sizes = {
      sm: "h-9 px-3 text-sm",
      md: "h-11 px-6 py-2",
      lg: "h-14 px-8 py-3 text-lg",
    };

    return (
      <button
        className={cn(
          baseClasses,
          variants[variant],
          sizes[size],
          className
        )}
        ref={ref}
        {...props}
      />
    );
  }
);

Button.displayName = "Button";

export { Button };