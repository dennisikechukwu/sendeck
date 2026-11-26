import type { ReactNode } from "react"

type PriceCardProps = {
  figure: ReactNode
  title: string
  body: string
  revealOffset: string
}

export function PriceCard({ figure, title, body, revealOffset }: PriceCardProps) {
  return (
    <div
      className="flex reveal flex-col gap-4 rounded-card p-8 ring-1 ring-white/15 transition-[box-shadow,background-color] duration-300 hover:bg-white/5 hover:ring-white/35 md:p-10"
      style={{ "--reveal-offset": revealOffset }}
    >
      <div className="text-display font-light text-white tabular-nums">{figure}</div>
      <p className="text-lg font-medium text-white">{title}</p>
      <p className="max-w-sm text-white/70">{body}</p>
    </div>
  )
}
