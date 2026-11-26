"use client"

import { Menu, X } from "lucide-react"
import { useEffect, useId, useState } from "react"

import { TextLink } from "@/components/marketing/TextLink"
import { Button } from "@/components/ui/button"
import type { NavItem } from "@/content/marketing/navigation"
import { cn } from "@/lib/utils"

type MobileMenuProps = {
  links: NavItem[]
  login: NavItem
  openLabel: string
  closeLabel: string
  tone?: "onLight" | "adaptive"
  className?: string
}

export function MobileMenu({
  links,
  login,
  openLabel,
  closeLabel,
  tone = "onLight",
  className,
}: MobileMenuProps) {
  const [isOpen, setIsOpen] = useState(false)
  const panelId = useId()

  useEffect(() => {
    if (!isOpen) return

    function closeOnEscape(event: KeyboardEvent) {
      if (event.key === "Escape") setIsOpen(false)
    }

    document.addEventListener("keydown", closeOnEscape)
    return () => document.removeEventListener("keydown", closeOnEscape)
  }, [isOpen])

  const close = () => setIsOpen(false)

  return (
    <div className={className}>
      <Button
        variant="ghost"
        size="icon"
        aria-expanded={isOpen}
        aria-controls={panelId}
        aria-label={isOpen ? closeLabel : openLabel}
        onClick={() => setIsOpen((open) => !open)}
        className={cn(
          tone === "adaptive" &&
            "text-white group-data-solid/header:text-foreground hover:bg-white/10 hover:text-white group-data-solid/header:hover:bg-muted aria-expanded:bg-white/10 aria-expanded:text-white group-data-solid/header:aria-expanded:bg-muted group-data-solid/header:aria-expanded:text-foreground",
        )}
      >
        {isOpen ? <X aria-hidden className="size-5" /> : <Menu aria-hidden className="size-5" />}
      </Button>

      {/* Grid rows animate 0fr → 1fr so the panel can open and close without measuring height. */}
      <div
        id={panelId}
        className={cn(
          "absolute inset-x-0 top-full z-10 grid border-b border-border bg-background transition-[grid-template-rows,visibility] duration-300 ease-out",
          isOpen ? "visible grid-rows-[1fr]" : "invisible grid-rows-[0fr] border-transparent",
        )}
      >
        <nav aria-label="Main" className="overflow-hidden">
          <ul className="page-container flex flex-col py-4">
            {[...links, login].map((item) => (
              <li key={item.href}>
                <TextLink href={item.href} onClick={close} className="w-full text-lg">
                  {item.label}
                </TextLink>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </div>
  )
}
