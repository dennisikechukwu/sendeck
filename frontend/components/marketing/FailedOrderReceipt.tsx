import { StatusBadge } from "@/components/orders/StatusBadge"
import { problem } from "@/content/marketing/problem"
import { formatNaira } from "@/lib/format"

const { receipt } = problem
const minus = (amount: number) => `−${formatNaira(amount)}`

// As it scrolls into view, the sale is struck out and the costs land one by one.
export function FailedOrderReceipt() {
  return (
    <div className="reveal rounded-card bg-white p-6 shadow-xl ring-1 shadow-ink/5 ring-border md:p-8">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="font-medium text-foreground">{receipt.title}</p>
          <p className="mt-1 text-sm text-muted-foreground">{receipt.meta}</p>
        </div>
        <span className="reveal" style={{ "--reveal-offset": "20%" }}>
          <StatusBadge status="cancelled" />
        </span>
      </div>

      <dl className="mt-6 divide-y divide-border text-sm">
        <div className="flex justify-between gap-4 py-3">
          <dt className="text-foreground">{receipt.sale.label}</dt>
          <dd className="relative text-foreground tabular-nums">
            {formatNaira(receipt.sale.amount)}
            <span className="sr-only"> ({receipt.sale.lostNote})</span>
            <span
              aria-hidden
              className="absolute inset-x-0 top-1/2 h-0.5 strike-on-scroll bg-signal-red"
            />
          </dd>
        </div>

        {receipt.costs.map((cost, index) => (
          <div
            key={cost.label}
            className="flex reveal justify-between gap-4 py-3"
            style={{ "--reveal-offset": `${8 + index * 6}%` }}
          >
            <dt className="text-muted-foreground">{cost.label}</dt>
            <dd className="text-signal-red tabular-nums">{minus(cost.amount)}</dd>
          </div>
        ))}

        <div
          className="flex reveal justify-between gap-4 py-3"
          style={{ "--reveal-offset": "20%" }}
        >
          <dt className="text-muted-foreground">{receipt.stock.label}</dt>
          <dd className="text-foreground tabular-nums">{receipt.stock.value}</dd>
        </div>
      </dl>

      <div
        className="mt-2 flex reveal items-baseline justify-between gap-4 border-t-2 border-foreground pt-4"
        style={{ "--reveal-offset": "26%" }}
      >
        <p className="text-sm font-medium text-foreground">{receipt.total.label}</p>
        <p className="text-3xl font-light tracking-tight text-signal-red tabular-nums">
          {minus(receipt.total.amount)}
        </p>
      </div>

      <p className="mt-6 text-xs text-muted-foreground">{receipt.footnote}</p>
    </div>
  )
}
