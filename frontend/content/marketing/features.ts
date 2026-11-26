import type { NavItem } from "./navigation"

export type Feature = {
  title: string
  body: string
}

export const features = {
  label: "What it does",
  headingLines: ["Everything between", "the chat and the rider."],
  items: [
    {
      title: "Order intake",
      body: "Reads orders from your WhatsApp chats: items, sizes, address and total.",
    },
    {
      title: "WhatsApp confirmation",
      body: "Sends each customer a summary with Confirm, Change or Cancel.",
    },
    {
      title: "Follow-ups",
      body: "Nudges customers who go quiet, on the schedule you set.",
    },
    {
      title: "Risk flags",
      body: "Warns you about buyers with past cancellations before you send a rider.",
    },
    {
      title: "Approval rules",
      body: "You decide what Sendeck confirms on its own and what it asks you first.",
    },
    {
      title: "Activity log",
      body: "Every message and decision on an order, in order, so you can see what happened.",
    },
    {
      title: "Dashboard",
      body: "Today's orders, who hasn't replied and what needs you, on your phone.",
    },
  ],
  cta: { label: "Start free", href: "/signup" },
  ctaNote: "Your first 50 confirmations are free.",
} satisfies {
  label: string
  headingLines: string[]
  items: Feature[]
  cta: NavItem
  ctaNote: string
}
