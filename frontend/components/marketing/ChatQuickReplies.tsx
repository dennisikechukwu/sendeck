import { Reply } from "lucide-react"

import { cn } from "@/lib/utils"

type ChatQuickRepliesProps = {
  replies: string[]
  // When set, this reply is shown being tapped after the delay.
  tap?: { reply: string; delayMs: number }
}

// WhatsApp's reply buttons: stacked under the message, one per row. Spans, not
// buttons, because this is a picture of the app, not a control.
export function ChatQuickReplies({ replies, tap }: ChatQuickRepliesProps) {
  return (
    <div className="divide-y divide-border border-t border-border bg-white">
      {replies.map((reply) => {
        const isTapped = reply === tap?.reply

        return (
          <span
            key={reply}
            className={cn(
              "flex h-8 items-center justify-center gap-1.5 text-sm text-chat-accent",
              isTapped && "motion-safe:animate-tap",
            )}
            style={isTapped ? { "--enter-delay": `${tap.delayMs}ms` } : undefined}
          >
            <Reply aria-hidden className="size-4" />
            {reply}
          </span>
        )
      })}
    </div>
  )
}
