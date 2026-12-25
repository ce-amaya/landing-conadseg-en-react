import { site } from '../../lib/config'
import { cn } from '../../lib/cn'

type BrandMarkProps = { tone?: 'light' | 'dark'; className?: string }

/** Renders the logo from site.config.json when `logo.src` is set, otherwise a text wordmark. */
export function BrandMark({ tone = 'light', className }: BrandMarkProps) {
  if (site.logo.src) {
    return <img src={site.logo.src} alt={site.logo.alt} className={cn('h-9 w-auto', className)} />
  }

  return (
    <span className={cn('flex flex-col leading-none', className)}>
      <span
        className={cn(
          'font-heading text-xl font-extrabold tracking-tight',
          tone === 'light' ? 'text-primary' : 'text-text-on-dark',
        )}
      >
        {site.company.shortName}
        <span className={tone === 'light' ? 'text-text-primary' : 'text-accent-on-dark'}> Ltda.</span>
      </span>
      <span
        className={cn(
          'mt-1 hidden text-[10px] font-medium uppercase tracking-[0.14em] sm:block',
          tone === 'light' ? 'text-text-muted' : 'text-text-on-dark-muted',
        )}
      >
        {site.company.descriptor}
      </span>
    </span>
  )
}
