import Link from "next/link"

import { Logo } from "@/components/brand/Logo"
import { TextLink } from "@/components/marketing/TextLink"
import { footer } from "@/content/marketing/closing"

export function SiteFooter() {
  return (
    <footer className="bg-ink text-white">
      <div className="page-container">
        <div className="page-grid gap-y-12 py-16">
          <div className="col-span-full flex flex-col gap-4 md:col-span-4 lg:col-span-6">
            <Link href="/" className="inline-flex min-h-11 w-fit items-center">
              <Logo tone="onDark" className="h-7 w-auto" />
            </Link>
            <p className="text-white/70">{footer.tagline}</p>
          </div>

          {footer.groups.map((group) => (
            <nav
              key={group.title}
              aria-label={group.title}
              className="col-span-2 flex flex-col gap-2 lg:col-span-3"
            >
              <p className="text-sm text-white/60">{group.title}</p>
              <ul>
                {group.links.map((link) => (
                  <li key={link.href}>
                    <TextLink href={link.href} tone="onDark" className="text-sm">
                      {link.label}
                    </TextLink>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        <p className="border-t border-white/15 py-6 text-sm text-white/60">{footer.copyright}</p>
      </div>
    </footer>
  )
}
