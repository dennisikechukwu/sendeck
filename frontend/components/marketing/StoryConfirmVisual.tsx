import { Clock } from "lucide-react"

import { ChatBubble } from "@/components/marketing/ChatBubble"
import { ChatOrderSummary } from "@/components/marketing/ChatOrderSummary"
import { ChatQuickReplies } from "@/components/marketing/ChatQuickReplies"
import { ChatWindow } from "@/components/marketing/ChatWindow"
import { howItWorks } from "@/content/marketing/how-it-works"

const { confirm } = howItWorks

export function StoryConfirmVisual() {
  return (
    <ChatWindow name={confirm.name} initials={confirm.initials} subtitle={confirm.subtitle}>
      <ChatBubble
        side="outgoing"
        senderLabel={confirm.sender}
        time={confirm.time}
        delayMs={0}
        footer={<ChatQuickReplies replies={confirm.replies} />}
      >
        {confirm.intro}
        <ChatOrderSummary rows={confirm.rows} />
      </ChatBubble>
      {/* Styled like WhatsApp's centred system notes. */}
      <p className="mt-1.5 inline-flex items-center gap-1.5 self-center rounded-lg bg-white/90 px-3 py-1 text-xs font-light text-muted-foreground shadow-xs">
        <Clock aria-hidden className="size-3.5" />
        {confirm.followUpNote}
      </p>
    </ChatWindow>
  )
}
