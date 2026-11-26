export const pricing = {
  label: "Pricing",
  headingLines: ["You pay when", "a customer says yes."],
  intro:
    "Sendeck charges per confirmed order. Orders that are cancelled or never answered cost you nothing.",
  free: {
    count: 50,
    title: "confirmations free",
    body: "Your first 50 confirmed orders cost nothing, so you can watch it work on real customers.",
  },
  paid: {
    // Shown as-is until the price is set.
    price: "[PRICE]",
    title: "per confirmed order",
    body: "After your first 50. You only pay for orders your customers confirm.",
  },
  cta: { label: "Start free", href: "/signup" },
}
