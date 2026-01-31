import * as React from "react";
import { cn } from "@/lib/utils";

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "default" | "outline";
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "default", ...props }, ref) => {
    const base =
      "inline-flex items-center justify-center gap-2 whitespace-nowrap text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50";

    const styles =
      variant === "outline"
        ? "border border-border bg-background hover:bg-muted text-foreground"
        : "bg-foreground text-background hover:opacity-90";

    return (
      <button
        ref={ref}
        className={cn(base, styles, "px-4 py-2", className)}
        {...props}
      />
    );
  }
);
Button.displayName = "Button";
