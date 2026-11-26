import { ArrowButtonLink } from "@/components/marketing/ArrowButtonLink"
import { MarketingSection } from "@/components/marketing/MarketingSection"
import { PriceCard } from "@/components/marketing/PriceCard"
import { SectionHeading } from "@/components/marketing/SectionHeading"
import { pricing } from "@/content/marketing/pricing"

export function Pricing() {
  return (
    <MarketingSection id="pricing" labelledBy="pricing-heading" tone="ink">
      <div className="page-grid gap-y-16">
        <SectionHeading
          id="pricing-heading"
          label={pricing.label}
          lines={pricing.headingLines}
          tone="onDark"
          className="col-span-full lg:col-span-6"
        />
        <div className="col-span-full flex flex-col items-start gap-8 md:col-span-6 lg:col-span-5 lg:col-start-8 lg:self-end">
          <p className="reveal text-lg/relaxed text-white/70" style={{ "--reveal-offset": "12%" }}>
            {pricing.intro}
          </p>
          <div className="reveal" style={{ "--reveal-offset": "16%" }}>
            <ArrowButtonLink
              href={pricing.cta.href}
              label={pricing.cta.label}
              variant="inverse"
              size="lg"
            />
          </div>
        </div>

        <div className="col-span-full grid gap-4 md:grid-cols-2">
          <PriceCard
            figure={
              <>
                {/* The animated number is decoration; screen readers get the plain one. */}
                <span
                  aria-hidden
                  className="count-up"
                  style={{ "--count-to": String(pricing.free.count) }}
                />
                <span className="sr-only">{pricing.free.count}</span>
              </>
            }
            title={pricing.free.title}
            body={pricing.free.body}
            revealOffset="0%"
          />
          <PriceCard
            figure={pricing.paid.price}
            title={pricing.paid.title}
            body={pricing.paid.body}
            revealOffset="6%"
          />
        </div>
      </div>
    </MarketingSection>
  )
}
