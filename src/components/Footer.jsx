import { Link } from 'react-router-dom'
import {
  FOOTER_COMPANY,
  FOOTER_CONTACT,
  FOOTER_EXPLORE,
  FOOTER_STATS,
  SOCIAL_LINKS,
  WORKING_HOURS,
} from '../data/homeData'
import { useContent } from '../services/contentService'
import { Icon } from './Icons'
import { Logo } from './Logo'
import { StatCard } from './StatCard'
import { NewsletterCard } from './NewsletterCard'
import './Footer.css'

export function Footer() {
  const { stats } = useContent()

  return (
    <footer className="footer">
      <div className="footer__grid-bg" aria-hidden="true" />
      <div className="footer__orb footer__orb--left" aria-hidden="true" />
      <div className="footer__orb footer__orb--right" aria-hidden="true" />

      <button
        type="button"
        className="footer__top-btn"
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        aria-label="Scroll to top"
      >
        <Icon name="arrow-up" size={18} />
      </button>

      <div className="container footer__inner">
        <div className="footer__stats">
          {(Array.isArray(stats) && stats.length > 0 ? stats : FOOTER_STATS).map((stat) => (
            <StatCard key={stat.label} {...stat} />
          ))}
        </div>

        <NewsletterCard />

        <div className="section-divider footer__divider" />

        <div className="footer__directory">
          <div className="footer__brand-col">
            <Link to="/" className="footer__logo" aria-label="Sklassics home">
              <Logo height={48} variant="footer" />
            </Link>
            <p className="footer__tagline">
              Your one-stop destination for cutting-edge AI projects, stunning
              web designs, professional portfolios, and multi-faith wedding
              platform discovery.
            </p>
            <div className="footer__socials">
              {SOCIAL_LINKS.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  aria-label={social.name}
                  className="footer__social-btn"
                >
                  <Icon name={social.icon} size={17} />
                </a>
              ))}
            </div>
          </div>

          <div className="footer__links-col">
            <h4 className="footer__heading">Explore</h4>
            <ul className="footer__list">
              {FOOTER_EXPLORE.map((item) => (
                <li key={item.label}>
                  <Link to={item.href} className="footer__link">
                    <Icon name={item.icon} size={15} />
                    <span>{item.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer__links-col">
            <h4 className="footer__heading">Company</h4>
            <ul className="footer__list">
              {FOOTER_COMPANY.map((item) => (
                <li key={item.label}>
                  <Link to={item.href} className="footer__link">
                    <Icon name={item.icon} size={15} />
                    <span>{item.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer__contact-col">
            <h4 className="footer__heading">Get In Touch</h4>
            <ul className="footer__contact-list">
              {FOOTER_CONTACT.map((item) => (
                <li key={item.label}>
                  <a href={item.href} className="footer__contact-item">
                    <span className="footer__contact-icon" aria-hidden="true">
                      <Icon name={item.icon} size={16} />
                    </span>
                    <span>{item.label}</span>
                  </a>
                </li>
              ))}
            </ul>

            <div className="footer__hours">
              <p className="footer__hours-title">Working Hours</p>
              {WORKING_HOURS.map((row) => (
                <div key={row.days} className="footer__hours-row">
                  <span className="footer__hours-days">{row.days}</span>
                  <span className="footer__hours-time">{row.time}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="footer__bottom">
        <div className="container footer__bottom-inner">
          <p className="footer__copyright">© 2026 All rights reserved.</p>
          <p className="footer__crafted">
            Crafted with{' '}
            <span className="footer__heart" aria-label="love">
              <Icon name="heart-fill" size={14} />
            </span>{' '}
            in India
          </p>
          <div className="footer__legal">
            <Link to="/contact">Privacy Policy</Link>
            <Link to="/contact">Terms of Service</Link>
            <Link to="/contact">Sitemap</Link>
          </div>
        </div>
      </div>
    </footer>
  )
}