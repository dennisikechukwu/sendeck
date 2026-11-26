const sale = { item: "2 × Ankara wrap dress", amount: 38_500 }
const riderFee = 3_000

export const problem = {
  label: "The problem",
  headingLines: ["A failed delivery", "costs you twice."],
  paragraphs: [
    "With pay on delivery, your customer pays nothing until the rider arrives. When they don't pick up, change their mind or aren't home, the order comes back.",
    "You pay the rider both ways, your stock sits in a bag for days, and the sale you counted on is gone.",
  ],
  receipt: {
    title: "One failed delivery",
    meta: "Order 1042 · Ikeja, Lagos · Pay on delivery",
    sale: { label: sale.item, amount: sale.amount, lostNote: "not paid" },
    costs: [
      { label: "Rider to the customer", amount: riderFee },
      { label: "Rider back to you", amount: riderFee },
    ],
    stock: { label: "Dress away from your shelf", value: "4 days" },
    total: { label: "What this order made you", amount: riderFee * 2 },
    footnote: "Example amounts for one Lagos delivery. Your rider fees will differ.",
  },
}
