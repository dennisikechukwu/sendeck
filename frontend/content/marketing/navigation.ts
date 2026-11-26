export type NavItem = {
  label: string
  href: string
}

export const marketingNav = {
  links: [
    { label: "How it works", href: "/#how-it-works" },
    { label: "Pricing", href: "/#pricing" },
    { label: "FAQ", href: "/#faq" },
  ],
  login: { label: "Log in", href: "/login" },
  cta: { label: "Start free", href: "/signup" },
  menuOpenLabel: "Open menu",
  menuCloseLabel: "Close menu",
} satisfies {
  links: NavItem[]
  login: NavItem
  cta: NavItem
  menuOpenLabel: string
  menuCloseLabel: string
}
