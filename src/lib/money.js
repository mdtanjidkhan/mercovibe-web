// ফর্মের "19.99" ↔ Database এর 1999 (cent)
export const toCents = (value) => Math.round(Number(String(value).trim()) * 100);

export const fromCents = (cents) => (cents / 100).toFixed(2);

// সাময়িক। Currency Display component আসবে Task 10/21 এ
export const formatMoney = (cents, currency = "USD") =>
  new Intl.NumberFormat("en-US", { style: "currency", currency }).format(cents / 100);