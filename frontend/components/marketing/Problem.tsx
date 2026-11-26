import { FailedOrderReceipt } from "@/components/marketing/FailedOrderReceipt"
import { MarketingSection } from "@/components/marketing/MarketingSection"
import { SectionHeading } from "@/components/marketing/SectionHeading"
import { problem } from "@/content/marketing/problem"

export function Problem() {
  return (
    <MarketingSection labelledBy="problem-heading" tone="white">
      <div className="page-grid gap-y-16">
        <div className="col-span-full flex flex-col gap-8 lg:col-span-6">
          <SectionHeading id="problem-heading" label={problem.label} lines={problem.headingLines} />
          <div className="flex max-w-xl flex-col gap-4 text-lg/relaxed text-muted-foreground">
            {problem.paragraphs.map((paragraph, index) => (
              <p
                key={paragraph}
                className="reveal"
                style={{ "--reveal-offset": `${12 + index * 4}%` }}
              >
                {paragraph}
              </p>
            ))}
          </div>
        </div>

        <div className="col-span-full md:col-span-6 md:col-start-2 lg:col-span-5 lg:col-start-8 lg:self-center">
          <FailedOrderReceipt />
        </div>
      </div>
    </MarketingSection>
  )
}
