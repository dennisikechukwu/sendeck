import {
  Check,
  CircleDot,
  Clock,
  Hourglass,
  type LucideIcon,
  PackageCheck,
  Pencil,
  ShieldAlert,
  Truck,
  X,
} from "lucide-react"

import { orderStatusLabels } from "@/content/order-status"
import type { OrderStatus } from "@/lib/types"
import { cn } from "@/lib/utils"

// One colour and one icon per status, so colour is never the only signal.
const statusStyles: Record<OrderStatus, { icon: LucideIcon; className: string }> = {
  new: { icon: CircleDot, className: "bg-white text-foreground ring-1 ring-border" },
  awaiting_confirmation: { icon: Hourglass, className: "bg-cream text-muted-foreground" },
  needs_approval: { icon: ShieldAlert, className: "bg-marigold/20 text-ink" },
  confirmed: { icon: Check, className: "bg-mint text-primary" },
  changed: { icon: Pencil, className: "bg-cream text-foreground" },
  no_reply: { icon: Clock, className: "bg-cream text-muted-foreground" },
  cancelled: { icon: X, className: "bg-signal-red/10 text-signal-red" },
  dispatched: { icon: Truck, className: "bg-primary text-primary-foreground" },
  delivered: { icon: PackageCheck, className: "bg-mint text-primary" },
}

type StatusBadgeProps = {
  status: OrderStatus
  className?: string
}

export function StatusBadge({ status, className }: StatusBadgeProps) {
  const { icon: Icon, className: tone } = statusStyles[status]

  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-medium whitespace-nowrap",
        tone,
        className,
      )}
    >
      <Icon aria-hidden className="size-3.5" />
      {orderStatusLabels[status]}
    </span>
  )
}
