import Badge from "@/components/ui/Badge";

export default function StatusBadge({ status }) {
  return status === "active" ? (
    <Badge variant="success">Active</Badge>
  ) : (
    <Badge>Inactive</Badge>
  );
}