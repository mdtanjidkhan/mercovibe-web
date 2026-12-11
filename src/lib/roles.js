export const ROLES = {
  ADMIN: "admin",
  PRODUCT_MANAGER: "product_manager",
  SELLER: "seller",
  CUSTOMER: "customer",
};

export const ROLE_HOME = {
  admin: "/admin",
  product_manager: "/product-manager",
  seller: "/seller",
  customer: "/account",
};

export const getRoleHome = (role) => ROLE_HOME[role] || "/account";