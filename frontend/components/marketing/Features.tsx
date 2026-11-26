import { ArrowButtonLink } from "@/components/marketing/ArrowButtonLink"
import { FeatureItem } from "@/components/marketing/FeatureItem"
import { MarketingSection } from "@/components/marketing/MarketingSection"
import { SectionHeading } from "@/components/marketing/SectionHeading"
import { features } from "@/content/marketing/features"

const ITEMS_PER_ROW = 4

// Items in the same row start a little later from left to right.
const revealOffsetFor = (index: number) => `${(index % ITEMS_PER_ROW) * 4}%`

export function Features() {
  return (
    <MarketingSection id="features" labelledBy="features-heading" tone="white">
      <SectionHeading id="features-heading" label={features.label} lines={features.headingLines} />

      <ul className="mt-16 page-grid gap-y-12 lg:mt-20">
        {features.items.map((item, index) => (
          <FeatureItem
            key={item.title}
            index={index + 1}
            title={item.title}
            body={item.body}
            revealOffset={revealOffsetFor(index)}
          />
        ))}
        <li
          className="col-span-full flex reveal flex-col items-start justify-end gap-3 md:col-span-4 lg:col-span-3"
          style={{ "--reveal-offset": revealOffsetFor(features.items.length) }}
        >
          <ArrowButtonLink href={features.cta.href} label={features.cta.label} />
          <p className="text-sm text-muted-foreground">{features.ctaNote}</p>
        </li>
      </ul>
    </MarketingSection>
  )
}
