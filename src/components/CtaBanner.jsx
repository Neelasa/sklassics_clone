import { Link } from 'react-router-dom'
import { Icon } from './Icons'
import './CtaBanner.css'

export function CtaBanner() {
  return (
    <section className="cta-banner">
      <div className="container cta-banner__inner">
        <h2 className="cta-banner__title">Can&apos;t Find What You Need?</h2>
        <p className="cta-banner__subtitle">
          We build custom websites for any industry. Get in touch and let&apos;s
          discuss your project.
        </p>
        <Link to="/contact" className="btn-premium btn-premium--lg">
          Contact Us
          <Icon name="arrow-right" size={18} />
        </Link>
      </div>
    </section>
  )
}
