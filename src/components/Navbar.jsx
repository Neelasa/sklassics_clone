import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { NAV_LINKS } from '../data/homeData'
import { Logo } from './Logo'
import { Icon } from './Icons'
import './Navbar.css'

export function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const { pathname } = useLocation()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const closeMenu = () => setMenuOpen(false)
  const isRouteActive = (href) => pathname === href

  return (
    <header className={`navbar ${scrolled || menuOpen ? 'navbar--scrolled' : ''}`}>
      <div className="container navbar__inner">
        <Link to="/" className="navbar__brand" onClick={closeMenu}>
          <Logo height={40} />
        </Link>

        <nav className="navbar__links" aria-label="Primary navigation">
          {NAV_LINKS.map((item) =>
            item.external ? (
              <a
                key={item.label}
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                className="navbar__link"
              >
                {item.label}
              </a>
            ) : (
              <Link
                key={item.label}
                to={item.href}
                className={`navbar__link ${isRouteActive(item.href) ? 'navbar__link--active' : ''}`}
              >
                {item.label}
              </Link>
            )
          )}
        </nav>

        <div className="navbar__actions">
          <Link to="/contact" className="btn-premium navbar__cta">
            Get Started
          </Link>
          <button
            type="button"
            className="navbar__toggle"
            aria-label="Toggle menu"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((open) => !open)}
          >
            <Icon name={menuOpen ? 'close' : 'menu'} size={22} />
          </button>
        </div>
      </div>

      {menuOpen && (
        <div className="navbar__drawer">
          <div className="navbar__drawer-inner">
            {NAV_LINKS.map((item) =>
              item.external ? (
                <a
                  key={item.label}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="navbar__drawer-link"
                  onClick={closeMenu}
                >
                  {item.label}
                </a>
              ) : (
                <Link
                  key={item.label}
                  to={item.href}
                  className={`navbar__drawer-link ${
                    isRouteActive(item.href) ? 'navbar__drawer-link--active' : ''
                  }`}
                  onClick={closeMenu}
                >
                  {item.label}
                </Link>
              )
            )}
            <Link
              to="/contact"
              className="btn-premium navbar__drawer-cta"
              onClick={closeMenu}
            >
              Get Started
            </Link>
          </div>
        </div>
      )}
    </header>
  )
}
