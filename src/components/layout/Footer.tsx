import { Download } from 'lucide-react'
import { content, site } from '../../lib/config'
import { BrandMark } from '../ui/BrandMark'
import { Container } from '../ui/Container'

const copy = content.footer

export function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer id="contacto" className="bg-dark-section text-text-on-dark">
      <Container className="grid gap-10 py-14 md:grid-cols-3 md:gap-8">
        <div className="flex flex-col gap-4">
          <BrandMark tone="dark" />
          <p className="max-w-xs text-sm leading-relaxed text-text-on-dark-muted">{site.company.tagline}</p>
          <address className="text-sm not-italic leading-relaxed text-text-on-dark-muted">
            {site.contact.address}
            <br />
            {site.contact.city} · {site.contact.country}
          </address>
        </div>

        <div className="flex flex-col gap-4">
          <h2 className="eyebrow text-text-on-dark">{copy.contactTitle}</h2>
          <ul className="flex flex-col gap-2 text-sm text-text-on-dark-muted">
            <li>
              <a href={`mailto:${site.contact.email}`} className="hover:text-accent-on-dark">
                {site.contact.email}
              </a>
            </li>
            <li>
              <a href={site.contact.phoneHref} className="hover:text-accent-on-dark">
                {site.contact.phone}
              </a>
            </li>
            <li>{site.contact.hours}</li>
          </ul>
          <ul className="flex flex-wrap gap-2">
            {site.social.map((item) => (
              <li key={item.label}>
                <a
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block rounded-brand border border-border-on-dark px-3 py-1.5 text-xs font-medium text-text-on-dark-muted transition-colors hover:border-accent-on-dark hover:text-accent-on-dark"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="flex flex-col gap-4">
          <h2 className="eyebrow text-text-on-dark">{copy.servicesTitle}</h2>
          <ul className="flex flex-col gap-2 text-sm text-text-on-dark-muted">
            {content.services.items.map((item) => (
              <li key={item.label}>
                <a href="#servicios" className="hover:text-accent-on-dark">
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
          {site.brochure.href && (
            <a
              href={site.brochure.href}
              download
              className="mt-2 inline-flex items-center gap-2 text-sm font-semibold text-text-on-dark hover:text-accent-on-dark"
            >
              <Download className="size-4 text-accent-on-dark" aria-hidden="true" />
              {copy.brochureLabel}
            </a>
          )}
        </div>
      </Container>

      <div className="border-t border-border-on-dark">
        <Container className="flex flex-col gap-2 py-6 text-xs text-text-on-dark-muted md:flex-row md:items-center md:justify-between">
          <p>
            © {year} {site.company.legalLine}. {copy.rightsLabel}
          </p>
          <a href={site.legal.privacyHref} className="underline underline-offset-2 hover:text-accent-on-dark">
            {site.legal.privacyLabel}
          </a>
        </Container>
      </div>
    </footer>
  )
}
