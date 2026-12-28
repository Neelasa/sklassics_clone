import { Link } from 'react-router-dom'
import { Icon } from './Icons'
import './PageHero.css'

export function PageHero({
  breadcrumb,
  badge,
  titleStart,
  titleAccent,
  titleEnd = '',
  subtitle,
  pills = [],
  primaryCta,
  secondaryCta,
  stats = [],
}) {
  return (
    <section className="page-hero">
      <div className="page-hero__orb page-hero__orb--one" aria-hidden="true" />
      <div className="page-hero__orb page-hero__orb--two" aria-hidden="true" />

      <div className="container page-hero__inner">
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
            {primaryCta &&
              (primaryCta.external ? (
                <a
                  href={primaryCta.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-premium btn-premium--lg"
                >
                  {primaryCta.label}
                  <Icon name="arrow-right" size={18} />
                </a>
              ) : primaryCta.href.startsWith('#') ? (
                <a href={primaryCta.href} className="btn-premium btn-premium--lg">
                  {primaryCta.label}
                  <Icon name="arrow-right" size={18} />
                </a>
              ) : (
                <Link to={primaryCta.href} className="btn-premium btn-premium--lg">
                  {primaryCta.label}
                  <Icon name="arrow-right" size={18} />
                </Link>
              ))}

            {secondaryCta &&
              (secondaryCta.external ? (
                <a
                  href={secondaryCta.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="page-hero__secondary-btn"
                >
                  {secondaryCta.label}
                </a>
              ) : secondaryCta.href.startsWith('mailto:') ? (
                <a href={secondaryCta.href} className="page-hero__secondary-btn">
                  {secondaryCta.label}
                </a>
              ) : (
                <Link to={secondaryCta.href} className="page-hero__secondary-btn">
                  {secondaryCta.label}
                </Link>
              ))}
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
    </section>
  )
}
