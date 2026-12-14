import Badge from "@/components/ui/Badge";

const MAP = {
  draft: { variant: "neutral", label: "Draft" },
  pending: { variant: "info", label: "Pending" },
  approved: { variant: "success", label: "Published" },
  rejected: { variant: "danger", label: "Rejected" },
  suspended: { variant: "danger", label: "Suspended" },
  archived: { variant: "neutral", label: "Archived" },
};

export default function ProductStatusBadge({ status }) {
  const s = MAP[status] || MAP.draft;
  return <Badge variant={s.variant}>{s.label}</Badge>;
}