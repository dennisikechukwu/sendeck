"use client"

import type { ReactNode } from "react"
import { useSyncExternalStore } from "react"

import { cn } from "@/lib/utils"

// Just past the top, so the bar turns solid as soon as the page moves.
const SOLID_AFTER_PX = 24

function subscribeToScroll(onChange: () => void) {
  window.addEventListener("scroll", onChange, { passive: true })
  return () => window.removeEventListener("scroll", onChange)
}

const noSubscription = () => () => {}

type HeaderShellProps = {
  children: ReactNode
}

// Transparent over the hero, then a solid white bar once you scroll. It only becomes
// fixed after hydration: without JavaScript the header scrolls away with the hero
// instead of leaving white text over white sections.
export function HeaderShell({ children }: HeaderShellProps) {
  const isHydrated = useSyncExternalStore(
    noSubscription,
    () => true,
    () => false,
  )
  const isSolid = useSyncExternalStore(
    subscribeToScroll,
    () => window.scrollY > SOLID_AFTER_PX,
    () => false,
  )

  return (
    <header
      data-solid={isSolid || undefined}
      className={cn(
        "group/header inset-x-0 top-0 z-30 border-b transition-[background-color,border-color,box-shadow] duration-300 ease-out",
        isHydrated ? "fixed" : "absolute",
        isSolid ? "border-border bg-white shadow-xs" : "border-white/15 bg-transparent",
      )}
    >
      {children}
    </header>
  )
}
