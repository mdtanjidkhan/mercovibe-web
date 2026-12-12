// শুধু UI দেখানোর জন্য। আসল permission যাচাই Backend এ হয়।
export function canSee(user, item) {
  if (!item.permission) return true;
  if (user.role === "admin") return true;

  const owned = Array.isArray(user.permissions) ? user.permissions : [];
  const needed = Array.isArray(item.permission) ? item.permission : [item.permission];
  return needed.some((p) => owned.includes(p)); // যেকোনো একটা থাকলেই চলবে
}