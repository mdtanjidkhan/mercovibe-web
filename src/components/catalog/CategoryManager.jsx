"use client";

import CatalogManager from "./CatalogManager";
import CategoryFormModal from "./CategoryFormModal";
import StatusBadge from "./StatusBadge";

const columns = [
  {
    header: "Name",
    cell: (c) => (
      <div>
        <p className="font-medium text-navy">{c.name}</p>
        {c.nameBn && <p className="text-xs text-ink/60">{c.nameBn}</p>}
      </div>
    ),
  },
  { header: "Slug", cell: (c) => <span className="text-ink/70">{c.slug}</span> },
  { header: "Parent", cell: (c) => c.parentName || "—" },
  { header: "Order", cell: (c) => c.sortOrder },
  { header: "Status", cell: (c) => <StatusBadge status={c.status} /> },
];

export default function CategoryManager() {
  return (
    <CatalogManager
      resource="categories"
      title="Categories"
      singular="category"
      columns={columns}
      FormModal={CategoryFormModal}
    />
  );
}