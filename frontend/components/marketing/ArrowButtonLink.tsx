import { ArrowUpRight } from "lucide-react"
import Link from "next/link"

import { buttonVariants } from "@/components/ui/button"
import { cn } from "@/lib/utils"

type ArrowButtonLinkProps = {
  href: string
  label: string
  // "adaptive" is the white button over the hero and the green one once the header is solid.
  variant?: "default" | "inverse" | "adaptive"
  size?: "default" | "lg"
  className?: string
}

// The primary call to action: a button-styled link whose arrow nudges toward where it goes.
export function ArrowButtonLink({
  href,
  label,
  variant = "default",
  size = "default",
  className,
}: ArrowButtonLinkProps) {
  return (
    <Link
      href={href}
      className={cn(
        buttonVariants({ variant: variant === "adaptive" ? "inverse" : variant, size }),
        variant === "adaptive" &&
          "group-data-solid/header:bg-primary group-data-solid/header:text-primary-foreground group-data-solid/header:hover:bg-primary/90",
        className,
      )}
    >
      {label}
      <ArrowUpRight
        aria-hidden
        data-icon="inline-end"
        className="transition-transform duration-200 ease-out group-hover/button:translate-x-0.5 group-hover/button:-translate-y-0.5"
      />
    </Link>
  )
}
