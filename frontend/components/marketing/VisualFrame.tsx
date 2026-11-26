import type { ReactNode } from "react"

type VisualFrameProps = {
  title: string
  meta: string
  badge?: ReactNode
  children: ReactNode
}

// The card each "How it works" illustration sits in, so all four read as one product.
export function VisualFrame({ title, meta, badge, children }: VisualFrameProps) {
  return (
    <div className="overflow-hidden rounded-card bg-white shadow-xl ring-1 shadow-ink/10 ring-border">
      <div className="flex items-center justify-between gap-3 border-b border-border px-5 py-3.5">
        <div className="min-w-0">
          <p className="truncate text-sm font-medium text-foreground">{title}</p>
          <p className="truncate text-xs font-light text-muted-foreground">{meta}</p>
        </div>
        {badge}
      </div>
      {children}
    </div>
  )
}
