import { formatNaira } from "@/lib/format"

const order = {
  item: "Ankara wrap dress",
  size: "12",
  quantity: 2,
  unitPrice: 19_250,
  payment: "Pay on delivery",
  deliveryDay: "Thursday",
  area: "Lekki Phase 1",
}

// An illustration of one confirmation, seen on the customer's phone. Example vendor
// and customer, not real people.
export const confirmationDemo = {
  caption: "What your customer sees on WhatsApp",
  business: { name: "Bola Styles", initials: "BS", subtitle: "Business account" },
  senders: { customer: "Adaeze", business: "Bola Styles" },
  customerOrder: {
    text: `Good afternoon. I want ${order.quantity} of the ${order.item}, size ${order.size}, for ${order.deliveryDay}.`,
    time: "10:42",
  },
  confirmationRequest: {
    intro: "Hi Adaeze, please confirm your order:",
    rows: [
      { label: "Order", value: `${order.quantity} × ${order.item}, size ${order.size}` },
      {
        label: "Total",
        value: `${formatNaira(order.quantity * order.unitPrice)}, ${order.payment.toLowerCase()}`,
      },
      { label: "Delivery", value: `${order.deliveryDay}, ${order.area}` },
    ],
    replies: ["Confirm", "Change", "Cancel"],
    time: "10:42",
  },
  customerReply: { text: "Confirm", time: "10:44" },
  thanks: {
    text: `Thank you, Adaeze. Confirmed for ${order.deliveryDay}.`,
    time: "10:44",
  },
  // The vendor's side of the same moment.
  dashboard: { label: "In your Sendeck dashboard", order: "Order 1042 · Adaeze O." },
}
