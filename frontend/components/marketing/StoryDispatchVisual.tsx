import { VisualFrame } from "@/components/marketing/VisualFrame"
import { StatusBadge } from "@/components/orders/StatusBadge"
import { howItWorks } from "@/content/marketing/how-it-works"
import { formatNaira } from "@/lib/format"

const { dispatch } = howItWorks

export function StoryDispatchVisual() {
  return (
    <VisualFrame title={dispatch.title} meta={dispatch.meta}>
      <ul className="divide-y divide-border px-5 py-1">
        {dispatch.orders.map((order) => (
          <li key={order.customer} className="flex items-center justify-between gap-4 py-3">
            <div className="min-w-0">
              <p className="truncate text-sm text-foreground">{order.customer}</p>
              <p className="truncate text-xs font-light text-muted-foreground">{order.area}</p>
            </div>
            <div className="flex shrink-0 flex-col items-end gap-1 sm:flex-row sm:items-center sm:gap-3">
              <span className="text-sm font-light text-foreground tabular-nums">
                {formatNaira(order.total)}
              </span>
              <StatusBadge status={order.status} />
            </div>
          </li>
        ))}
      </ul>
    </VisualFrame>
  )
}
