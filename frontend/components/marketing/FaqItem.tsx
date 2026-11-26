import { Plus } from "lucide-react"

type FaqItemProps = {
  question: string
  answer: string
  revealOffset: string
}

// Native <details>: keyboard and screen reader support for free, and it works without JS.
export function FaqItem({ question, answer, revealOffset }: FaqItemProps) {
  return (
    <details
      className="group/faq reveal details-animated border-b border-border"
      style={{ "--reveal-offset": revealOffset }}
    >
      <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-6 py-6 text-lg text-foreground transition-colors duration-200 hover:text-primary">
        {question}
        <Plus
          aria-hidden
          className="size-5 shrink-0 text-muted-foreground transition-transform duration-300 ease-out group-open/faq:rotate-45 group-hover/faq:text-primary"
        />
      </summary>
      <p className="max-w-2xl pb-6 text-base/relaxed text-muted-foreground">{answer}</p>
    </details>
  )
}
