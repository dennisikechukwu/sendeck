import { ArrowButtonLink } from "@/components/marketing/ArrowButtonLink"
import { MarketingSection } from "@/components/marketing/MarketingSection"
import { closing } from "@/content/marketing/closing"

export function ClosingCta() {
  return (
    <MarketingSection labelledBy="closing-heading" tone="closing">
      <div className="flex flex-col items-start gap-10">
        <h2 id="closing-heading" className="text-heading font-light text-white">
          {closing.headingLines.map((line, index) => (
            <span
              key={line}
              className="block reveal"
              style={{ "--reveal-offset": `${index * 4}%` }}
            >
              {line}
            </span>
          ))}
        </h2>
        <div
          className="flex reveal flex-col items-start gap-4 sm:flex-row sm:items-center sm:gap-6"
          style={{ "--reveal-offset": "10%" }}
        >
          <ArrowButtonLink
            href={closing.cta.href}
            label={closing.cta.label}
            variant="inverse"
            size="lg"
          />
          <p className="text-sm text-white/80">{closing.note}</p>
        </div>
      </div>
    </MarketingSection>
  )
}
