import type { ReactNode } from "react"

type SectionTone = "white" | "cream" | "ink" | "closing"

const toneStyles: Record<SectionTone, string> = {
  white: "bg-white text-foreground",
  cream: "bg-cream text-foreground",
  ink: "bg-ink text-white",
  closing: "bg-closing text-white",
}

type MarketingSectionProps = {
  labelledBy: string
  tone: SectionTone
  id?: string
  children: ReactNode
}

// Every landing section shares one container and one vertical rhythm.
export function MarketingSection({ labelledBy, tone, id, children }: MarketingSectionProps) {
  return (
    <section id={id} aria-labelledby={labelledBy} className={toneStyles[tone]}>
      <div className="page-container py-24 lg:py-32">{children}</div>
    </section>
  )
}
