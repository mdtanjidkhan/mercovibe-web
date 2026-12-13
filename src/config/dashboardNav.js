import {
  LayoutDashboard, Users, ClipboardList, Store, Building2, Package, LayoutGrid,
  Tag, UserCog, ShoppingBag, CreditCard, Percent, Wallet, Layers, Repeat,
  Megaphone, Ticket, Star, FileText, Truck, Receipt, Coins, Languages,
  Settings, ScrollText, User, Plus, ClipboardCheck, Clock, Ban, Boxes,
  Sparkles, Bell, MapPin, Heart, Undo2, Landmark,
} from "lucide-react";

const item = (label, href, icon, opts = {}) => ({ label, href, icon, ...opts });

const ADMIN_NAV = [
  item("Overview", "/admin", LayoutDashboard, { ready: true }),
  item("Users", "/admin/users", Users),
  item("Seller Applications", "/admin/seller-applications", ClipboardList),
  item("Sellers", "/admin/sellers", Store),
  // item("Official Store", "/admin/official-store", Building2),
  item("Official Store", "/admin/official-store", Building2, { ready: true }),
  item("Products", "/admin/products", Package),
  // item("Categories", "/admin/categories", LayoutGrid),
  // item("Brands", "/admin/brands", Tag),
  item("Categories", "/admin/categories", LayoutGrid, { ready: true }),
item("Brands", "/admin/brands", Tag, { ready: true }),
  // item("Product Managers", "/admin/product-managers", UserCog),
  item("Product Managers", "/admin/product-managers", UserCog, { ready: true }),
  item("Orders", "/admin/orders", ShoppingBag),
  item("Payments", "/admin/payments", CreditCard),
  item("Commissions", "/admin/commissions", Percent),
  item("Payouts", "/admin/payouts", Wallet),
  item("Subscription Plans", "/admin/subscription-plans", Layers),
  item("Seller Subscriptions", "/admin/seller-subscriptions", Repeat),
  item("Promotions", "/admin/promotions", Megaphone),
  item("Coupons", "/admin/coupons", Ticket),
  item("Reviews", "/admin/reviews", Star),
  item("Reports", "/admin/reports", FileText),
  item("Shipping Settings", "/admin/shipping", Truck),
  item("Tax Settings", "/admin/tax", Receipt),
  item("Currency Settings", "/admin/currency", Coins),
  item("Language Settings", "/admin/languages", Languages),
  item("Platform Settings", "/admin/settings", Settings),
  item("Audit Logs", "/admin/audit-logs", ScrollText),
  item("Profile", "/admin/profile", User),
];

const PM_NAV = [
  item("Overview", "/product-manager", LayoutDashboard, { ready: true }),
  item("Official Store Products", "/product-manager/official-products", Store, { permission: "products.view" }),
  item("Add Product", "/product-manager/add-product", Plus, { permission: "products.create" }),
  item("Manage Products", "/product-manager/manage-products", Package, { permission: "products.edit" }),
  item("Product Review", "/product-manager/product-review", ClipboardCheck, { permission: ["products.approve", "products.reject"] }),
  item("Pending Approvals", "/product-manager/pending-approvals", Clock, { permission: ["products.approve", "products.reject"] }),
  // item("Categories", "/product-manager/categories", LayoutGrid, { permission: "categories.manage" }),
  // item("Brands", "/product-manager/brands", Tag, { permission: "brands.manage" }),
  item("Categories", "/product-manager/categories", LayoutGrid, { permission: "categories.manage", ready: true }),
item("Brands", "/product-manager/brands", Tag, { permission: "brands.manage", ready: true }),
  item("Inventory", "/product-manager/inventory", Boxes, { permission: "inventory.manage" }),
  item("Featured Products", "/product-manager/featured", Sparkles, { permission: "products.edit" }),
  item("Reports", "/product-manager/reports", FileText, { permission: "reports.view" }),
  item("Notifications", "/product-manager/notifications", Bell),
  item("Profile", "/product-manager/profile", User),
];

const SELLER_NAV = [
  item("Overview", "/seller", LayoutDashboard, { ready: true }),
  item("My Store", "/seller/store", Store),
  item("My Products", "/seller/my-products", Package),
  item("Add Product", "/seller/add-product", Plus),
  item("Pending Products", "/seller/pending-products", Clock),
  item("Rejected Products", "/seller/rejected-products", Ban),
  item("Inventory", "/seller/inventory", Boxes),
  item("Orders", "/seller/orders", ShoppingBag),
  item("Shipping", "/seller/shipping", Truck),
  item("Reviews", "/seller/reviews", Star),
  item("Earnings", "/seller/earnings", Wallet),
  item("Payouts", "/seller/payouts", Landmark),
  item("Subscription", "/seller/subscription", Repeat),
  item("Notifications", "/seller/notifications", Bell),
  item("Store Settings", "/seller/store-settings", Settings),
  item("Profile", "/seller/profile", User),
];

const CUSTOMER_NAV = [
  item("Overview", "/account", LayoutDashboard, { ready: true }),
  item("My Orders", "/account/orders", ShoppingBag),
  item("Track Orders", "/account/track", Truck),
  item("Wishlist", "/account/wishlist", Heart),
  item("Addresses", "/account/addresses", MapPin),
  item("Payments", "/account/payments", CreditCard),
  item("Reviews", "/account/reviews", Star),
  item("Returns & Refunds", "/account/returns", Undo2),
  item("Notifications", "/account/notifications", Bell),
  item("Profile", "/account/profile", User),
  item("Settings", "/account/settings", Settings),
];

export const DASHBOARDS = {
  admin: { title: "Admin", allowedRoles: ["admin"], nav: ADMIN_NAV },
  "product-manager": {
    title: "Product Manager",
    allowedRoles: ["product_manager"],
    nav: PM_NAV,
  },
  seller: { title: "Seller", allowedRoles: ["seller"], nav: SELLER_NAV },
  // Seller ও একই account এ কেনাকাটা করতে পারবে, তাই seller ও allowed
  account: { title: "My Account", allowedRoles: ["customer", "seller"], nav: CUSTOMER_NAV },
};