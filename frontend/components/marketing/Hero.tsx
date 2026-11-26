import Image from "next/image"
import Link from "next/link"

import { ArrowButtonLink } from "@/components/marketing/ArrowButtonLink"
import { ConfirmationDemo } from "@/components/marketing/ConfirmationDemo"
import { RevealText } from "@/components/marketing/RevealText"
import { hero } from "@/content/marketing/hero"

const WORD_STAGGER_MS = 110
const SUPPORT_DELAY_MS = 500

export function Hero() {
  return (
    <section
      aria-labelledby="hero-heading"
      className="relative isolate flex min-h-hero flex-col justify-center overflow-hidden bg-ink pt-header"
    >
      <Image
        src={hero.photo.src}
        alt=""
        fill
        sizes="100vw"
        placeholder="blur"
        fetchPriority="high"
        loading="eager"
        className="-z-10 drift-on-scroll object-cover"
        style={{ objectPosition: hero.photo.position }}
      />
      {/* Flat scrim, not a gradient: keeps white text above 4.5:1 on any part of the photo. */}
      <div aria-hidden className="absolute inset-0 -z-10 bg-ink/55" />

      <div className="page-container ease-away-on-scroll">
        <div className="page-grid gap-y-10 pt-12 pb-14.5 md:gap-y-12 md:pt-13 md:pb-18.5">
          <h1
            id="hero-heading"
            className="col-span-full text-display font-light text-white lg:col-span-10 xl:col-start-1 xl:row-start-1"
          >
            <RevealText
              lines={hero.headlineLines}
              staggerMs={WORD_STAGGER_MS}
              confirmedWord={hero.confirmedWord}
              tone="onDark"
            />
          </h1>

          <div
            className="col-span-full flex flex-col gap-8 motion-safe:animate-enter md:col-span-5 xl:col-start-1 xl:row-start-2"
            style={{ "--enter-delay": `${SUPPORT_DELAY_MS}ms` }}
          >
            <p className="text-lg/relaxed text-white/85">{hero.body}</p>

            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-6">
              <ArrowButtonLink
                href={hero.primaryCta.href}
                label={hero.primaryCta.label}
                variant="inverse"
                size="lg"
                className="w-full sm:w-auto"
              />
              <Link
                href={hero.secondaryCta.href}
                className="inline-flex min-h-11 items-center font-medium text-white underline decoration-white/50 underline-offset-4 transition-colors duration-200 hover:decoration-white"
              >
                {hero.secondaryCta.label}
              </Link>
            </div>

            <p className="text-sm text-white/70">{hero.note}</p>
          </div>

          {/* Wide screens only. The wrapper sits in the paragraph's row with no height of its
              own, and the card hangs upward from its bottom edge, so the card can never
              resize the rows or move the headline and paragraph. */}
          <div className="hidden xl:relative xl:col-span-4 xl:col-start-9 xl:row-start-2 xl:block xl:self-end">
            <ConfirmationDemo className="absolute inset-x-0 bottom-0" />
          </div>
        </div>
      </div>
    </section>
  )
}
