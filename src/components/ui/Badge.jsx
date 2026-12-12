import { cn } from "@/lib/cn";

// লেখার রং একটু গাঢ় করা হয়েছে, যাতে হালকা ব্যাকগ্রাউন্ডে পড়া যায় (accessible contrast)
const variants = {
  neutral: "bg-line text-ink",
  info: "bg-accent/10 text-[#2A5FB8]",
  success: "bg-success/10 text-success",
  warning: "bg-warning/15 text-[#8A5A0B]",
  danger: "bg-danger/10 text-[#B33A3A]",
};

export default function Badge({ variant = "neutral", className, children }) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium",
        variants[variant],
        className
      )}
    >
      {children}
    </span>
  );
}