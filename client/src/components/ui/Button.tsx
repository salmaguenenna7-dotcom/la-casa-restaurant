import { ButtonHTMLAttributes } from "react";
import { cn } from "../../lib/utils";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "outline" | "ghost";
}

export function Button({
  className,
  variant = "primary",
  ...props
}: ButtonProps) {
  return (
    <button
      className={cn(
        "inline-flex items-center justify-center px-6 py-3 text-sm font-medium tracking-wider uppercase transition-all duration-300",
        variant === "primary" && "bg-gold text-black hover:bg-white",
        variant === "outline" &&
          "border border-gold text-gold hover:bg-gold hover:text-black",
        variant === "ghost" && "text-white hover:text-gold",
        className,
      )}
      {...props}
    />
  );
}
