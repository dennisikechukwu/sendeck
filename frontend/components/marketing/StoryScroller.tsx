"use client"

import { type ReactNode, useEffect, useRef, useState } from "react"

import { cn } from "@/lib/utils"

type StoryStep = {
  title: string
  body: string
  visual: ReactNode
}

type StoryScrollerProps = {
  steps: StoryStep[]
}

// On wide screens the visuals sit in a pinned panel that follows the step you're
// reading. On phones each visual sits under its own step and nothing is pinned.
export function StoryScroller({ steps }: StoryScrollerProps) {
  const [activeIndex, setActiveIndex] = useState(0)
  const listRef = useRef<HTMLOListElement>(null)

  useEffect(() => {
    const items = listRef.current?.querySelectorAll("[data-step-index]")
    if (!items) return

    // A step becomes active as it crosses the middle band of the screen.
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveIndex(Number(entry.target.getAttribute("data-step-index")))
          }
        }
      },
      { rootMargin: "-45% 0px -45% 0px" },
    )

    items.forEach((item) => observer.observe(item))
    return () => observer.disconnect()
  }, [])

  const progress = (activeIndex + 1) / steps.length

  return (
    <div className="page-grid">
      <ol ref={listRef} className="relative col-span-full lg:col-span-5">
        <div aria-hidden className="absolute inset-y-0 left-0 hidden w-px bg-border lg:block">
          <div
            className="h-full origin-top bg-primary motion-safe:transition-transform motion-safe:duration-700 motion-safe:ease-out"
            style={{ transform: `scaleY(${progress})` }}
          />
        </div>

        {steps.map((step, index) => {
          const isActive = index === activeIndex

          return (
            <li
              key={step.title}
              data-step-index={index}
              aria-current={isActive ? "step" : undefined}
              className="flex flex-col gap-3 py-10 lg:min-h-story-step lg:justify-center lg:py-0 lg:pl-10"
            >
              <span
                className={cn(
                  "reveal text-sm tabular-nums transition-colors duration-500",
                  isActive ? "text-primary" : "text-muted-foreground",
                )}
              >
                {String(index + 1).padStart(2, "0")}
              </span>
              <h3
                className={cn(
                  "reveal text-2xl tracking-tight transition-colors duration-500 lg:text-3xl",
                  isActive ? "text-foreground" : "text-foreground lg:text-muted-foreground",
                )}
                style={{ "--reveal-offset": "4%" }}
              >
                {step.title}
              </h3>
              <p
                className="max-w-md reveal text-lg/relaxed text-muted-foreground"
                style={{ "--reveal-offset": "8%" }}
              >
                {step.body}
              </p>
              <div className="mt-6 reveal lg:hidden" style={{ "--reveal-offset": "10%" }}>
                {step.visual}
              </div>
            </li>
          )
        })}
      </ol>

      <div className="hidden lg:col-span-6 lg:col-start-7 lg:block">
        <div className="sticky top-0 flex h-svh items-center">
          <div className="grid w-full">
            {steps.map((step, index) => {
              const isActive = index === activeIndex

              return (
                <div
                  key={step.title}
                  aria-hidden={!isActive}
                  inert={!isActive}
                  className={cn(
                    "col-start-1 row-start-1 self-center motion-safe:transition-[opacity,transform,filter] motion-safe:duration-700 motion-safe:ease-out",
                    isActive
                      ? "translate-y-0 scale-100 opacity-100 blur-none"
                      : "pointer-events-none translate-y-6 scale-98 opacity-0 blur-sm",
                  )}
                >
                  {step.visual}
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </div>
  )
}
