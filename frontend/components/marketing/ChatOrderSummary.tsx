type ChatOrderSummaryProps = {
  rows: { label: string; value: string }[]
}

// Written the way a WhatsApp message would show it: plain lines, labels in bold.
export function ChatOrderSummary({ rows }: ChatOrderSummaryProps) {
  return (
    <dl className="mt-1.5 flex flex-col gap-0.5">
      {rows.map((row) => (
        <div key={row.label}>
          <dt className="inline font-medium">{row.label}: </dt>
          <dd className="inline tabular-nums">{row.value}</dd>
        </div>
      ))}
    </dl>
  )
}
