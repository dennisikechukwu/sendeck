import { cn } from "@/lib/utils"

type SectionHeadingProps = {
  id: string
  label: string
  lines: string[]
  tone?: "onLight" | "onDark"
  className?: string
}

export function SectionHeading({
  id,
  label,
  lines,
  tone = "onLight",
  className,
}: SectionHeadingProps) {
  return (
    <div className={cn("flex flex-col gap-5", className)}>
      <p
        className={cn(
          "reveal text-sm font-medium",
          tone === "onLight" ? "text-primary" : "text-marigold",
        )}
      >
        {label}
      </p>
      <h2 id={id} className="text-heading font-light">
        {lines.map((line, index) => (
          <span
            key={line}
            className="block reveal"
            style={{ "--reveal-offset": `${(index + 1) * 4}%` }}
          >
            {line}
          </span>
        ))}
      </h2>
    </div>
  )
}
