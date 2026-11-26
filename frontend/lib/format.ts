const nairaFormatter = new Intl.NumberFormat("en-NG", {
  style: "currency",
  currency: "NGN",
  maximumFractionDigits: 0,
})

// The one place money is formatted, so every amount reads "₦25,000".
export function formatNaira(amount: number): string {
  return nairaFormatter.format(amount)
}
