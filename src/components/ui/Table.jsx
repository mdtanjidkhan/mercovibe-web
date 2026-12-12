import { cn } from "@/lib/cn";

// ছোট স্ক্রিনে টেবিল নিজের ভিতরে স্ক্রল করবে, পুরো পেজ নড়বে না
export function Table({ className, children }) {
  return (
    <div className="overflow-x-auto rounded-xl border border-line bg-white shadow-card">
      <table className={cn("w-full text-left text-sm", className)}>{children}</table>
    </div>
  );
}

export function TableHead({ children }) {
  return <thead className="border-b border-line bg-surface">{children}</thead>;
}

export function TableBody({ children }) {
  return <tbody className="divide-y divide-line">{children}</tbody>;
}

export function TableRow({ className, children }) {
  return <tr className={cn("hover:bg-surface/60", className)}>{children}</tr>;
}

export function TableHeaderCell({ className, children }) {
  return (
    <th scope="col" className={cn("whitespace-nowrap px-4 py-3 font-semibold text-navy", className)}>
      {children}
    </th>
  );
}

export function TableCell({ className, children }) {
  return <td className={cn("px-4 py-3 text-ink", className)}>{children}</td>;
}