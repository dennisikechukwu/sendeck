import Link from "next/link"

import { Logo } from "@/components/brand/Logo"
import { ArrowButtonLink } from "@/components/marketing/ArrowButtonLink"
import { HeaderShell } from "@/components/marketing/HeaderShell"
import { MobileMenu } from "@/components/marketing/MobileMenu"
import { TextLink } from "@/components/marketing/TextLink"
import { marketingNav } from "@/content/marketing/navigation"

// Everything inside uses the "adaptive" tone: white over the hero photo, dark once
// HeaderShell turns the bar solid on scroll.
export function SiteHeader() {
  return (
    <HeaderShell>
      <div className="page-container motion-safe:animate-enter">
        <div className="page-grid h-header items-center">
          <Link
            href="/"
            className="col-span-2 inline-flex min-h-11 w-fit items-center md:col-span-4 lg:col-span-3"
          >
            <Logo tone="adaptive" className="h-7 w-auto" />
          </Link>

          <nav aria-label="Main" className="hidden lg:col-span-5 lg:col-start-5 lg:block">
            <ul className="flex items-center gap-8">
              {marketingNav.links.map((link) => (
                <li key={link.href}>
                  <TextLink href={link.href} tone="adaptive" className="text-sm">
                    {link.label}
                  </TextLink>
                </li>
              ))}
            </ul>
          </nav>

          <div className="col-span-2 flex items-center justify-end gap-2 md:col-span-4 lg:col-span-3 lg:gap-6">
            <TextLink
              href={marketingNav.login.href}
              tone="adaptive"
              className="hidden text-sm lg:inline-flex"
            >
              {marketingNav.login.label}
            </TextLink>
            <ArrowButtonLink
              href={marketingNav.cta.href}
              label={marketingNav.cta.label}
              variant="adaptive"
            />
            <MobileMenu
              className="lg:hidden"
              links={marketingNav.links}
              login={marketingNav.login}
              openLabel={marketingNav.menuOpenLabel}
              closeLabel={marketingNav.menuCloseLabel}
              tone="adaptive"
            />
          </div>
        </div>
      </div>
    </HeaderShell>
  )
}
