/* eslint-disable @next/next/no-img-element */
"use client";

import CatalogManager from "./CatalogManager";
import BrandFormModal from "./BrandFormModal";
import StatusBadge from "./StatusBadge";

const columns = [
  {
    header: "Name",
    cell: (b) => (
      <div className="flex items-center gap-3">
        {b.logo?.url ? (
          <img src={b.logo.url} alt="" className="h-10 w-10 shrink-0 rounded-lg object-contain" />
        ) : (
          <div className="h-10 w-10 shrink-0 rounded-lg bg-surface" />
        )}
        <span className="font-medium text-navy">{b.name}</span>
      </div>
    ),
  },
  { header: "Slug", cell: (b) => <span className="text-ink/70">{b.slug}</span> },
  {
    header: "Website",
    cell: (b) =>
      b.website ? (
        <a
          href={b.website}
          target="_blank"
          rel="noopener noreferrer"
          className="text-accent hover:underline"
        >
          Visit
        </a>
      ) : (
        "—"
      ),
  },
  { header: "Status", cell: (b) => <StatusBadge status={b.status} /> },
];

export default function BrandManager() {
  return (
    <CatalogManager
      resource="brands"
      title="Brands"
      singular="brand"
      columns={columns}
      FormModal={BrandFormModal}
    />
  );
}