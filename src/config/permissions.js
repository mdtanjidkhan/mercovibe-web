export const PERMISSION_GROUPS = [
  {
    title: "Products",
    items: [
      { value: "products.view", label: "View products" },
      { value: "products.create", label: "Create products" },
      { value: "products.edit", label: "Edit products" },
      { value: "products.approve", label: "Approve seller products" },
      { value: "products.reject", label: "Reject seller products" },
      { value: "products.delete", label: "Delete products" },
    ],
  },
  {
    title: "Catalog",
    items: [
      { value: "categories.manage", label: "Manage categories" },
      { value: "brands.manage", label: "Manage brands" },
    ],
  },
  {
    title: "Operations",
    items: [
      { value: "inventory.manage", label: "Manage inventory" },
      { value: "reports.view", label: "View reports" },
    ],
  },
];

export const PERMISSION_LABELS = Object.fromEntries(
  PERMISSION_GROUPS.flatMap((g) => g.items.map((i) => [i.value, i.label]))
);