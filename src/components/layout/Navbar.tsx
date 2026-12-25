import { useState } from 'react'
import { Menu, X } from 'lucide-react'
import { content, site } from '../../lib/config'
import { BrandMark } from '../ui/BrandMark'
import { Button } from '../ui/Button'
import { Container } from '../ui/Container'
import { useContactModal } from '../contact/ContactModalProvider'

export function Navbar() {
  const [open, setOpen] = useState(false)
  const { openContact } = useContactModal()

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-surface/95 backdrop-blur">
      <Container className="flex h-16 items-center justify-between gap-6 md:h-18">
        <a href="#inicio" className="shrink-0" aria-label={`${site.company.name} — inicio`}>
          <BrandMark />
        </a>

        <nav aria-label="Principal" className="hidden lg:block">
          <ul className="flex items-center gap-7">
            {site.navigation.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className="font-heading text-xs font-semibold uppercase tracking-[0.12em] text-text-primary transition-colors hover:text-primary"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <Button onClick={openContact} className="hidden px-4 py-2.5 text-xs sm:inline-flex">
            {content.navbar.ctaLabel}
          </Button>
          <button
            type="button"
            onClick={() => setOpen((value) => !value)}
            aria-expanded={open}
            aria-controls="mobile-nav"
            className="rounded-brand p-2 text-text-primary hover:bg-surface-alt lg:hidden"
          >
            {open ? <X className="size-6" aria-hidden="true" /> : <Menu className="size-6" aria-hidden="true" />}
            <span className="sr-only">{open ? content.navbar.menuCloseLabel : content.navbar.menuOpenLabel}</span>
          </button>
        </div>
      </Container>

      {open && (
        <nav id="mobile-nav" aria-label="Principal móvil" className="border-t border-border bg-surface lg:hidden">
          <Container className="flex flex-col gap-1 py-4">
            {site.navigation.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="py-2.5 font-heading text-sm font-semibold uppercase tracking-[0.12em] text-text-primary hover:text-primary"
              >
                {item.label}
              </a>
            ))}
            <Button
              onClick={() => {
                setOpen(false)
                openContact()
              }}
              className="mt-3 sm:hidden"
            >
              {content.navbar.ctaLabel}
            </Button>
          </Container>
        </nav>
      )}
    </header>
  )
}
