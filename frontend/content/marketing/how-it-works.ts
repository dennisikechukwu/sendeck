import { formatNaira } from "@/lib/format"
import type { OrderStatus } from "@/lib/types"

const exampleOrderTotal = 38_500

export const howItWorks = {
  label: "How it works",
  headingLines: ["From chat to doorstep,", "checked at every step."],
  steps: [
    {
      title: "Your customer orders on WhatsApp",
      body: "They message you the way they already do. Nothing new for them to download or fill in.",
    },
    {
      title: "Sendeck reads the order",
      body: "Items, size, address, delivery day and total are pulled from the chat into one clean order.",
    },
    {
      title: "Sendeck confirms with the customer",
      body: "It sends a summary with Confirm, Change or Cancel, and follows up if they go quiet.",
    },
    {
      title: "Only confirmed orders go out",
      body: "Your rider leaves for customers who said yes. Orders that need your judgement wait for you.",
    },
  ],
  // Illustrations for each step. Example people and orders, not real customers.
  // The vendor's phone: the customer's messages arrive, Sendeck's go out from the vendor.
  chat: {
    name: "Adaeze Okafor",
    initials: "AO",
    subtitle: "online",
    sender: "Adaeze",
    messages: [
      { text: "Good afternoon. Is the Ankara wrap dress still available?", time: "10:40" },
      {
        text: "I want 2, size 12. 14 Admiralty Way, Lekki Phase 1. Thursday please.",
        time: "10:42",
      },
    ],
  },
  order: {
    title: "New order",
    meta: "Read from Adaeze's chat at 10:42",
    rows: [
      { label: "Customer", value: "Adaeze Okafor" },
      { label: "Items", value: "2 × Ankara wrap dress" },
      { label: "Size", value: "12" },
      { label: "Address", value: "14 Admiralty Way, Lekki Phase 1" },
      { label: "Delivery", value: "Thursday" },
      { label: "Payment", value: "Pay on delivery" },
      { label: "Total", value: formatNaira(exampleOrderTotal) },
    ],
  },
  confirm: {
    name: "Adaeze Okafor",
    initials: "AO",
    subtitle: "online",
    sender: "Sendeck, for you",
    intro: "Hi Adaeze, please confirm your order:",
    rows: [
      { label: "Order", value: "2 × Ankara wrap dress, size 12" },
      { label: "Total", value: `${formatNaira(exampleOrderTotal)}, pay on delivery` },
      { label: "Delivery", value: "Thursday, Lekki Phase 1" },
    ],
    replies: ["Confirm", "Change", "Cancel"],
    time: "10:42",
    followUpNote: "No reply? Sendeck follows up after the time you set.",
  },
  dispatch: {
    title: "Today's dispatch",
    meta: "3 ready to go · 1 needs you · 1 not sent",
    orders: [
      {
        customer: "Adaeze O.",
        area: "Lekki Phase 1",
        total: exampleOrderTotal,
        status: "confirmed",
      },
      { customer: "Tunde B.", area: "Yaba", total: 12_000, status: "confirmed" },
      { customer: "Chioma E.", area: "Surulere", total: 24_500, status: "needs_approval" },
      { customer: "Ngozi A.", area: "Ajah", total: 17_000, status: "confirmed" },
      { customer: "Ibrahim M.", area: "Ikeja", total: 9_800, status: "cancelled" },
    ] satisfies { customer: string; area: string; total: number; status: OrderStatus }[],
  },
}
