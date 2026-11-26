import { cn } from "@/lib/utils"

type RevealTextProps = {
  lines: string[]
  staggerMs: number
  // This word arrives in the base colour and then settles into the accent.
  confirmedWord?: string
  tone?: "onLight" | "onDark"
}

const confirmedStyles = {
  onLight: { className: "text-primary", from: "var(--color-muted-text)" },
  onDark: { className: "text-marigold", from: "var(--color-white)" },
}

export function RevealText({ lines, staggerMs, confirmedWord, tone = "onLight" }: RevealTextProps) {
  const wordsPerLine = lines.map((line) => line.split(" "))
  const confirmed = confirmedStyles[tone]

  return wordsPerLine.map((words, lineIndex) => {
    const firstWordIndex = wordsPerLine
      .slice(0, lineIndex)
      .reduce((count, previous) => count + previous.length, 0)

    return (
      <span key={lineIndex} className="block">
        {words.map((word, index) => {
          const isConfirmed = word === confirmedWord
          const delay = `${(firstWordIndex + index) * staggerMs}ms`

          return (
            <span key={index}>
              <span
                className={cn(
                  "inline-block",
                  isConfirmed
                    ? cn(confirmed.className, "motion-safe:animate-enter-confirm")
                    : "motion-safe:animate-enter",
                )}
                style={
                  isConfirmed
                    ? { "--enter-delay": delay, "--confirm-from": confirmed.from }
                    : { "--enter-delay": delay }
                }
              >
                {word}
              </span>
              {index < words.length - 1 && " "}
            </span>
          )
        })}{" "}
      </span>
    )
  })
}
