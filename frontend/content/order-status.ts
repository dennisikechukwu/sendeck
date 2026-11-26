import type { OrderStatus } from "@/lib/types"

export const orderStatusLabels: Record<OrderStatus, string> = {
  new: "New",
  awaiting_confirmation: "Awaiting reply",
  needs_approval: "Needs your approval",
  confirmed: "Confirmed",
  changed: "Changed",
  no_reply: "No reply",
  cancelled: "Cancelled",
  dispatched: "Dispatched",
  delivered: "Delivered",
}
