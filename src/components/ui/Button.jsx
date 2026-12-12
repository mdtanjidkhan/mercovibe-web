import { forwardRef } from "react";
import { cn } from "@/lib/cn";
import Spinner from "./Spinner";

const variants = {
  primary: "bg-accent text-white hover:bg-accent/90",
  secondary: "bg-navy text-white hover:bg-navy/90",
  outline: "border border-line bg-white text-navy hover:bg-surface",
  ghost: "text-navy hover:bg-surface",
  danger: "bg-danger text-white hover:bg-danger/90",
};

// মোবাইলে সব বাটন কমপক্ষে 44px (h-11)
const sizes = {
  sm: "h-11 px-3 text-sm md:h-9",
  md: "h-11 px-4 text-sm",
  lg: "h-12 px-6 text-base",
  icon: "h-11 w-11 md:h-10 md:w-10",
};

const Button = forwardRef(function Button(
  {
    variant = "primary",
    size = "md",
    loading = false,
    fullWidth = false,
    disabled,
    type = "button",
    className,
    children,
    ...props
  },
  ref
) {
  return (
    <button
      ref={ref}
      type={type}
      disabled={disabled || loading}
      className={cn(
        "inline-flex items-center justify-center gap-2 rounded-lg font-medium transition-colors disabled:cursor-not-allowed disabled:opacity-60",
        variants[variant],
        sizes[size],
        fullWidth && "w-full",
        className
      )}
      {...props}
    >
      {loading && <Spinner size="sm" />}
      {children}
    </button>
  );
});

export default Button;