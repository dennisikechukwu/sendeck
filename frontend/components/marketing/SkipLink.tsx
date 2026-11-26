import { site } from "@/content/site"

type SkipLinkProps = {
  targetId: string
}

export function SkipLink({ targetId }: SkipLinkProps) {
  return (
    <a
      href={`#${targetId}`}
      className="sr-only z-20 rounded-lg bg-primary px-4 py-3 font-medium text-primary-foreground focus:not-sr-only focus:absolute focus:top-4 focus:left-4"
    >
      {site.skipLinkLabel}
    </a>
  )
}
