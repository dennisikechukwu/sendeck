import type { StaticImageData } from "next/image"

import heroVendorPhoto from "@/public/images/hero-vendor.jpg"

import type { NavItem } from "./navigation"

export const hero = {
  // Each entry is one line of the headline. The break is deliberate.
  headlineLines: ["Every order,", "confirmed."],
  // Arrives in the base colour, then turns to the accent like a confirmed order.
  confirmedWord: "confirmed.",
  body: "Sendeck turns your WhatsApp chats into orders and confirms each one with the customer before your rider leaves.",
  primaryCta: { label: "Start free", href: "/signup" },
  secondaryCta: { label: "See how it works", href: "/#how-it-works" },
  note: "Your first 50 confirmations are free.",
  photo: {
    src: heroVendorPhoto,
    // Keeps her face and phone in frame on wide screens, where the portrait photo is cropped most.
    position: "50% 15%",
  },
} satisfies {
  headlineLines: string[]
  confirmedWord: string
  body: string
  primaryCta: NavItem
  secondaryCta: NavItem
  note: string
  photo: { src: StaticImageData; position: string }
}
