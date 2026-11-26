import { ChatBubble } from "@/components/marketing/ChatBubble"
import { ChatWindow } from "@/components/marketing/ChatWindow"
import { howItWorks } from "@/content/marketing/how-it-works"

const { chat } = howItWorks

export function StoryChatVisual() {
  return (
    <ChatWindow name={chat.name} initials={chat.initials} subtitle={chat.subtitle}>
      {chat.messages.map((message) => (
        <ChatBubble
          key={message.time}
          side="incoming"
          senderLabel={chat.sender}
          time={message.time}
          delayMs={0}
        >
          {message.text}
        </ChatBubble>
      ))}
    </ChatWindow>
  )
}
