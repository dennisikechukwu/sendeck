import { Logo } from "@/components/brand/Logo"
import { ChatBubble } from "@/components/marketing/ChatBubble"
import { ChatOrderSummary } from "@/components/marketing/ChatOrderSummary"
import { ChatQuickReplies } from "@/components/marketing/ChatQuickReplies"
import { ChatWindow } from "@/components/marketing/ChatWindow"
import { DemoStatusChip } from "@/components/marketing/DemoStatusChip"
import { confirmationDemo as demo } from "@/content/marketing/confirmation-demo"
import { cn } from "@/lib/utils"

// One pass, timed to follow the headline: "confirmed." settles at ~1.7s, then the
// order arrives, the customer taps Confirm, and the vendor's status flips. No loop.
const TIMELINE_MS = {
  card: 900,
  customerOrder: 1500,
  confirmationRequest: 2300,
  tapConfirm: 3500,
  customerReply: 3800,
  thanks: 4500,
  statusSwitch: 4700,
}

type ConfirmationDemoProps = {
  className?: string
}

export function ConfirmationDemo({ className }: ConfirmationDemoProps) {
  const request = demo.confirmationRequest

  return (
    <figure
      className={cn("motion-safe:animate-enter", className)}
      style={{ "--enter-delay": `${TIMELINE_MS.card}ms` }}
    >
      <figcaption className="mb-2 text-sm font-light text-white/75">{demo.caption}</figcaption>

      <ChatWindow
        name={demo.business.name}
        initials={demo.business.initials}
        subtitle={demo.business.subtitle}
      >
        <ChatBubble
          side="outgoing"
          senderLabel={demo.senders.customer}
          time={demo.customerOrder.time}
          delayMs={TIMELINE_MS.customerOrder}
        >
          {demo.customerOrder.text}
        </ChatBubble>

        <ChatBubble
          side="incoming"
          senderLabel={demo.senders.business}
          time={request.time}
          delayMs={TIMELINE_MS.confirmationRequest}
          footer={
            <ChatQuickReplies
              replies={request.replies}
              tap={{ reply: demo.customerReply.text, delayMs: TIMELINE_MS.tapConfirm }}
            />
          }
        >
          {request.intro}
          <ChatOrderSummary rows={request.rows} />
        </ChatBubble>

        <ChatBubble
          side="outgoing"
          senderLabel={demo.senders.customer}
          time={demo.customerReply.time}
          delayMs={TIMELINE_MS.customerReply}
        >
          {demo.customerReply.text}
        </ChatBubble>

        <ChatBubble
          side="incoming"
          senderLabel={demo.senders.business}
          time={demo.thanks.time}
          delayMs={TIMELINE_MS.thanks}
        >
          {demo.thanks.text}
        </ChatBubble>
      </ChatWindow>

      <div className="mt-3 flex items-center gap-3 rounded-card bg-white px-4 py-3 shadow-xl ring-1 shadow-ink/10 ring-border">
        <Logo showWordmark={false} className="size-7 shrink-0" />
        <div className="min-w-0 flex-1">
          <p className="truncate text-xs font-light text-muted-foreground">
            {demo.dashboard.label}
          </p>
          <p className="truncate text-sm text-foreground">{demo.dashboard.order}</p>
        </div>
        <DemoStatusChip switchDelayMs={TIMELINE_MS.statusSwitch} />
      </div>
    </figure>
  )
}
