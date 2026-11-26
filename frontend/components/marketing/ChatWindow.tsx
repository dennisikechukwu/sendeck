import { ChevronLeft, Phone, Video } from "lucide-react"
import type { ReactNode } from "react"

type ChatWindowProps = {
  name: string
  initials: string
  subtitle: string
  children: ReactNode
}

// A WhatsApp chat screen in the app's light theme: header, wallpaper, messages.
export function ChatWindow({ name, initials, subtitle, children }: ChatWindowProps) {
  return (
    <div className="overflow-hidden rounded-card bg-white shadow-xl ring-1 shadow-ink/10 ring-border">
      <div className="flex items-center gap-2 border-b border-border px-3 py-2">
        <ChevronLeft aria-hidden className="size-5 shrink-0 text-chat-accent" />
        <span
          aria-hidden
          className="flex size-9 shrink-0 items-center justify-center rounded-full bg-mint text-sm text-primary"
        >
          {initials}
        </span>
        <div className="min-w-0 flex-1">
          <p className="truncate text-sm font-medium text-foreground">{name}</p>
          <p className="truncate text-xs font-light text-muted-foreground">{subtitle}</p>
        </div>
        <Video aria-hidden className="size-5 shrink-0 text-chat-accent" />
        <Phone aria-hidden className="ml-3 size-4.5 shrink-0 text-chat-accent" />
      </div>
      <div className="flex flex-col gap-1.5 bg-chat-wallpaper p-3">{children}</div>
    </div>
  )
}
