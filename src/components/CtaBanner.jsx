import { Link } from 'react-router-dom'
import { Icon } from './Icons'
import './CtaBanner.css'

const isExternal = (href = '') => /^(https?:)?\/\//i.test(href)
const isSpecial = (href = '') =>
  href.startsWith('#') || href.startsWith('mailto:') || href.startsWith('tel:')

function BannerAction({ cta, variant = 'primary', withIcon = false }) {
  if (!cta) return null

  const className =
    variant === 'primary'
      ? 'btn-premium btn-premium--lg'
      : 'cta-banner__secondary'
  const content = (
    <>
      {cta.label}
      {withIcon && <Icon name="arrow-right" size={18} />}
    </>
  )

  if (cta.external || isExternal(cta.href)) {
    return (
      <a
        href={cta.href}
        target="_blank"
        rel="noopener noreferrer"
        className={className}
      >
        {content}
      </a>
    )
  }

  if (isSpecial(cta.href)) {
    return (
      <a href={cta.href} className={className}>
        {content}
      </a>
    )
  }

  return (
    <Link to={cta.href} className={className}>
      {content}
    </Link>
  )
}

export function CtaBanner({
  badge,
  title = "Can't Find What You Need?",
  titleAccent,
  subtitle = "We build custom websites for any industry. Get in touch and let's discuss your project.",
  primaryCta = { label: 'Contact Us', href: '/contact' },
  secondaryCta,
}) {
  return (
    <section className="cta-banner">
      <div className="container cta-banner__inner">
        {badge && <span className="section-badge cta-banner__badge">{badge}</span>}
        <h2 className="cta-banner__title">
          {title}
          {titleAccent && (
            <>
              {' '}
              <span className="gradient-text">{titleAccent}</span>
            </>
          )}
        </h2>
        {subtitle && <p className="cta-banner__subtitle">{subtitle}</p>}
        <div className="cta-banner__actions">
          <BannerAction cta={primaryCta} withIcon />
          <BannerAction cta={secondaryCta} variant="secondary" />
        </div>
      </div>
    </section>
  )
}
