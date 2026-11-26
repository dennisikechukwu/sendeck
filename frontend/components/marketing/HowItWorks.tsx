import { MarketingSection } from "@/components/marketing/MarketingSection"
import { SectionHeading } from "@/components/marketing/SectionHeading"
import { StoryChatVisual } from "@/components/marketing/StoryChatVisual"
import { StoryConfirmVisual } from "@/components/marketing/StoryConfirmVisual"
import { StoryDispatchVisual } from "@/components/marketing/StoryDispatchVisual"
import { StoryOrderVisual } from "@/components/marketing/StoryOrderVisual"
import { StoryScroller } from "@/components/marketing/StoryScroller"
import { howItWorks } from "@/content/marketing/how-it-works"

// In step order: the chat, the order Sendeck reads from it, the confirmation, dispatch.
const stepVisuals = [
  <StoryChatVisual key="chat" />,
  <StoryOrderVisual key="order" />,
  <StoryConfirmVisual key="confirm" />,
  <StoryDispatchVisual key="dispatch" />,
]

export function HowItWorks() {
  const steps = howItWorks.steps.map((step, index) => ({ ...step, visual: stepVisuals[index] }))

  return (
    <MarketingSection id="how-it-works" labelledBy="how-it-works-heading" tone="cream">
      <SectionHeading
        id="how-it-works-heading"
        label={howItWorks.label}
        lines={howItWorks.headingLines}
      />
      <div className="mt-12 lg:mt-0">
        <StoryScroller steps={steps} />
      </div>
    </MarketingSection>
  )
}
