import { CheckCheck } from "lucide-react"
import type { ReactNode } from "react"

import { cn } from "@/lib/utils"

type ChatBubbleProps = {
  // From the phone owner's point of view: outgoing is theirs (green, right).
  side: "incoming" | "outgoing"
  senderLabel: string
  time: string
  delayMs: number
  children: ReactNode
  // Reply buttons attached under the message, as WhatsApp shows them.
  footer?: ReactNode
}

export function ChatBubble({
  side,
  senderLabel,
  time,
  delayMs,
  children,
  footer,
}: ChatBubbleProps) {
  const isOutgoing = side === "outgoing"

  return (
    <div
      className={cn(
        "overflow-hidden rounded-lg shadow-xs motion-safe:animate-enter",
        isOutgoing
          ? "ml-10 self-end rounded-tr-none bg-chat-outgoing"
          : "mr-10 self-start rounded-tl-none bg-white",
      )}
      style={{ "--enter-delay": `${delayMs}ms` }}
    >
      <div className="relative px-2.5 pt-1.5 pb-2 text-sm/snug font-light text-foreground">
        <span className="sr-only">{senderLabel}: </span>
        {children}
        {/* Reserves room on the last line so the time sits in the corner like WhatsApp. */}
        <span aria-hidden className={cn("inline-block", isOutgoing ? "w-16" : "w-11")} />
        <span className="absolute right-2 bottom-1 inline-flex items-center gap-0.5 text-xs font-light text-muted-foreground tabular-nums">
          {time}
          {isOutgoing && <CheckCheck aria-label="Read" className="size-4 text-chat-tick" />}
        </span>
      </div>
      {footer}
    </div>
  )
}
