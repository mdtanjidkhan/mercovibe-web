import Link from "next/link";
import { cn } from "@/lib/cn";

// ready = false হলে লিংক হয় না, ধূসর লেখা হয়ে থাকে (পেজ এখনো বানানো হয়নি)
export default function MaybeLink({
  href,
  ready = true,
  soon = false,
  className,
  children,
  ...props
}) {
  if (ready) {
    return (
      <Link href={href} className={className} {...props}>
        {children}
      </Link>
    );
  }
  return (
    <span aria-disabled="true" className={cn("cursor-not-allowed opacity-60", className)}>
      {children}
      {soon && (
        <span className="ml-1.5 rounded-full bg-line px-1.5 py-0.5 text-[10px] font-medium text-ink/70">
          Soon
        </span>
      )}
    </span>
  );
}