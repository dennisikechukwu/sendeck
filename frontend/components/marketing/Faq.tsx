import { FaqItem } from "@/components/marketing/FaqItem"
import { MarketingSection } from "@/components/marketing/MarketingSection"
import { SectionHeading } from "@/components/marketing/SectionHeading"
import { faq } from "@/content/marketing/faq"

export function Faq() {
  return (
    <MarketingSection id="faq" labelledBy="faq-heading" tone="white">
      <div className="page-grid gap-y-12">
        <SectionHeading
          id="faq-heading"
          label={faq.label}
          lines={faq.headingLines}
          className="col-span-full lg:sticky lg:top-28 lg:col-span-4 lg:self-start"
        />
        <div className="col-span-full border-t border-border lg:col-span-7 lg:col-start-6">
          {faq.entries.map((entry, index) => (
            <FaqItem
              key={entry.question}
              question={entry.question}
              answer={entry.answer}
              revealOffset={`${index * 3}%`}
            />
          ))}
        </div>
      </div>
    </MarketingSection>
  )
}
