import { StatusBadge } from "@/components/orders/StatusBadge"

type DemoStatusChipProps = {
  switchDelayMs: number
}

// Both badges share one grid cell. The resting state is "confirmed", so with reduced
// motion (or no animation at all) the finished state is what shows.
export function DemoStatusChip({ switchDelayMs }: DemoStatusChipProps) {
  const delay = { "--enter-delay": `${switchDelayMs}ms` }

  return (
    <span className="grid shrink-0 justify-items-end">
      <span
        aria-hidden
        className="col-start-1 row-start-1 opacity-0 motion-safe:animate-fade-out"
        style={delay}
      >
        <StatusBadge status="awaiting_confirmation" />
      </span>
      <span className="col-start-1 row-start-1 motion-safe:animate-enter" style={delay}>
        <StatusBadge status="confirmed" />
      </span>
    </span>
  )
}
