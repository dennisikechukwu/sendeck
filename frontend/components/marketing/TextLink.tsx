import Link from "next/link"
import type { ReactNode } from "react"

import { cn } from "@/lib/utils"

type TextLinkTone = "onLight" | "onDark" | "adaptive"

// "adaptive" is white over the hero and dark once the header (group/header) is solid.
const toneClasses: Record<TextLinkTone, string> = {
  onLight: "text-foreground hover:text-primary",
  onDark: "text-white hover:text-white/80",
  adaptive:
    "text-white hover:text-white/80 group-data-solid/header:text-foreground group-data-solid/header:hover:text-primary",
}

type TextLinkProps = {
  href: string
  children: ReactNode
  underline?: "always" | "hover"
  tone?: TextLinkTone
  className?: string
  onClick?: () => void
}

export function TextLink({
  href,
  children,
  underline = "hover",
  tone = "onLight",
  className,
  onClick,
}: TextLinkProps) {
  return (
    <Link
      href={href}
      onClick={onClick}
      className={cn(
        "group/link inline-flex min-h-11 items-center font-medium transition-colors duration-200",
        toneClasses[tone],
        className,
      )}
    >
      <span
        className={cn(
          "relative after:absolute after:inset-x-0 after:-bottom-0.5 after:h-px after:origin-left after:bg-current after:transition-transform after:duration-200 after:ease-out",
          underline === "hover" &&
            "after:scale-x-0 group-hover/link:after:scale-x-100 group-focus-visible/link:after:scale-x-100",
        )}
      >
        {children}
      </span>
    </Link>
  )
}
