import { Inbox } from "lucide-react";

export default function EmptyState({ icon: Icon = Inbox, title, description, action }) {
  return (
    <div className="flex flex-col items-center justify-center px-4 py-12 text-center">
      <div className="flex h-12 w-12 items-center justify-center rounded-full bg-surface text-ink/50">
        <Icon className="h-6 w-6" />
      </div>
      <h3 className="mt-4 text-base font-semibold text-navy">{title}</h3>
      {description && <p className="mt-1 max-w-sm text-sm text-ink/70">{description}</p>}
      {action && <div className="mt-4">{action}</div>}
    </div>
  );
}