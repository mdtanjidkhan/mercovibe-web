// Cloudinary এর ছবি ছোট ও হালকা করে আনতে (f_auto = সেরা ফরম্যাট, q_auto = সেরা মান)
export function cldUrl(url, width = 400) {
  if (!url || !url.includes("/upload/")) return url || "";
  return url.replace("/upload/", `/upload/f_auto,q_auto,c_limit,w_${width}/`);
}