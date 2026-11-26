import { ClosingCta } from "@/components/marketing/ClosingCta"
import { Faq } from "@/components/marketing/Faq"
import { Features } from "@/components/marketing/Features"
import { Hero } from "@/components/marketing/Hero"
import { HowItWorks } from "@/components/marketing/HowItWorks"
import { Pricing } from "@/components/marketing/Pricing"
import { Problem } from "@/components/marketing/Problem"

export default function HomePage() {
  return (
    <>
      <Hero />
      <Problem />
      <HowItWorks />
      <Features />
      <Pricing />
      <Faq />
      <ClosingCta />
    </>
  )
}
