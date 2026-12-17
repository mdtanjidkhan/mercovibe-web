
// ব্র্যান্ডের নাম এক জায়গায়। বদলাতে চাইলে শুধু এখানে।
export const SITE_NAME = "Mercovibe";

// true মানে সেই পেজ/ফিচার তৈরি আছে। যে task এ বানানো হবে, সেখানে true করা হবে।
export const READY = {
  search: true, // Task 11-A ✅
  shopPages: true, // Task 11-A ✅: /shop, /search, /deals, /categories, /category, /brand, /store
  productPages: false, // Task 11-B: /product/[slug]
  cart: false, // Task 12
  wishlist: false, // Task 20
  bestSellers: false, // Task 13 এর পরে (order data লাগে)
  becomeSeller: false, // Task 14
  staticPages: false, // Task 10-B: About, Contact, Help, FAQ, Privacy, Terms
};