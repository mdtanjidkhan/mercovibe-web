import { cn } from "@/lib/cn";

// সর্বোচ্চ চওড়া প্রায় 1440px
export default function Container({ className, children }) {
  return <div className={cn("mx-auto w-full max-w-[1440px] px-4 md:px-6", className)}>{children}</div>;
}