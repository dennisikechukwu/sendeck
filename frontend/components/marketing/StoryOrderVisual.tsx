import { VisualFrame } from "@/components/marketing/VisualFrame"
import { StatusBadge } from "@/components/orders/StatusBadge"
import { howItWorks } from "@/content/marketing/how-it-works"

const { order } = howItWorks

export function StoryOrderVisual() {
  return (
    <VisualFrame title={order.title} meta={order.meta} badge={<StatusBadge status="new" />}>
      <dl className="divide-y divide-border px-5 py-1 text-sm">
        {order.rows.map((row) => (
          <div key={row.label} className="flex justify-between gap-6 py-2.5">
            <dt className="font-light text-muted-foreground">{row.label}</dt>
            <dd className="text-right font-light text-foreground tabular-nums">{row.value}</dd>
          </div>
        ))}
      </dl>
    </VisualFrame>
  )
}
