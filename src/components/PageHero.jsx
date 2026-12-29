import { Link } from 'react-router-dom'
import { Icon } from './Icons'
import './PageHero.css'

const isExternalHref = (href = '') => /^(https?:)?\/\//i.test(href)
const isSpecialHref = (href = '') =>
  href.startsWith('#') ||
  href.startsWith('mailto:') ||
  href.startsWith('tel:')

function HeroAction({ cta, className, withIcon = false }) {
  if (!cta) return null

  const content = (
    <>
      {cta.label}
      {withIcon && <Icon name="arrow-right" size={18} />}
    </>
  )

  if (cta.external || isExternalHref(cta.href)) {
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

  if (isSpecialHref(cta.href)) {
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

export function PageHero({
  breadcrumb,
  badge,
  titleStart,
  titleAccent,
  titleEnd = '',
  subtitle,
  quote,
  pills = [],
  primaryCta,
  secondaryCta,
  stats = [],
  previews = [],
  previewFootnote,
}) {
  const hasPreviews = previews.length > 0

  return (
    <section className={`page-hero ${hasPreviews ? 'page-hero--split' : ''}`}>
      <div className="page-hero__orb page-hero__orb--one" aria-hidden="true" />
      <div className="page-hero__orb page-hero__orb--two" aria-hidden="true" />

      <div
        className={`container page-hero__inner ${
          hasPreviews ? 'page-hero__inner--split' : ''
        }`}
      >
        <div className="page-hero__content">
          {breadcrumb && (
            <nav className="page-hero__breadcrumb" aria-label="Breadcrumb">
              <Link to="/">Home</Link>
              <Icon name="chevron-right" size={14} />
              <span>{breadcrumb}</span>
            </nav>
          )}

          {badge && (
            <span className="section-badge page-hero__badge">
              <Icon name="sparkles" size={14} />
              {badge}
            </span>
          )}

          <h1 className="page-hero__title">
            {titleStart}{' '}
            {titleAccent && <span className="gradient-text">{titleAccent}</span>}
            {titleEnd ? ` ${titleEnd}` : ''}
          </h1>

          {subtitle && <p className="page-hero__subtitle">{subtitle}</p>}

          {quote && <p className="page-hero__quote">&ldquo;{quote}&rdquo;</p>}

          {pills.length > 0 && (
            <div className="page-hero__pills">
              {pills.map((pill) => (
                <span key={pill} className="page-hero__pill">
                  {pill}
                </span>
              ))}
            </div>
          )}

          {(primaryCta || secondaryCta) && (
            <div className="page-hero__actions">
              <HeroAction
                cta={primaryCta}
                className="btn-premium btn-premium--lg"
                withIcon
              />
              <HeroAction
                cta={secondaryCta}
                className="page-hero__secondary-btn"
              />
            </div>
          )}

          {stats.length > 0 && (
            <div className="page-hero__stats">
              {stats.map((stat) => (
                <div key={stat.label} className="page-hero__stat">
                  <span className="page-hero__stat-value">{stat.value}</span>
                  <span className="page-hero__stat-label">{stat.label}</span>
                </div>
              ))}
            </div>
          )}
        </div>

        {hasPreviews && (
          <div
            className={`page-hero__showcase page-hero__showcase--${Math.min(
              previews.length,
              4
            )}`}
          >
            {previews.map((preview, index) => (
              <figure
                key={`${preview.image}-${preview.label || preview.alt || index}`}
                className="page-hero__preview"
              >
                <img
                  src={preview.image}
                  alt={preview.alt || preview.label || 'Sklassics showcase'}
                  className="page-hero__preview-img"
                  loading="eager"
                  decoding="async"
                />
                {(preview.label || preview.meta) && (
                  <figcaption className="page-hero__preview-caption">
                    {preview.label && (
                      <span className="page-hero__preview-label">
                        {preview.icon && (
                          <Icon name={preview.icon} size={14} />
                        )}
                        {preview.label}
                      </span>
                    )}
                    {preview.meta && (
                      <span className="page-hero__preview-meta">
                        {preview.meta}
                      </span>
                    )}
                  </figcaption>
                )}
              </figure>
            ))}
            {previewFootnote && (
              <div className="page-hero__showcase-note">
                <Icon name="sparkles" size={15} />
                <span>{previewFootnote}</span>
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  )
}
