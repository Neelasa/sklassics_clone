import { useState } from 'react'
import { Icon } from './Icons'
import './NewsletterCard.css'

export function NewsletterCard() {
  const [email, setEmail] = useState('')
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (event) => {
    event.preventDefault()
    if (!email.trim()) return
    setSubmitted(true)
    setEmail('')
  }

  return (
    <div className="newsletter">
      <div className="newsletter__glow" aria-hidden="true" />
      <div className="newsletter__content">
        <div className="newsletter__copy">
          <span className="newsletter__eyebrow">
            <span className="newsletter__spark">
              <Icon name="sparkles" size={14} />
            </span>
            Stay Updated
          </span>
          <h3 className="newsletter__title">Get Exclusive Updates</h3>
          <p className="newsletter__subtitle">
            Subscribe for the latest projects, AI innovations, and wedding
            platform recommendations.
          </p>
        </div>

        <div className="newsletter__form-wrap">
          <form className="newsletter__form" onSubmit={handleSubmit}>
            <div className="newsletter__input-group">
              <span className="newsletter__mail-icon" aria-hidden="true">
                <Icon name="mail" size={16} />
              </span>
              <input
                type="email"
                className="newsletter__input"
                placeholder="Enter your email"
                aria-label="Email address"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value)
                  if (submitted) setSubmitted(false)
                }}
                required
              />
            </div>
            <button type="submit" className="btn-premium newsletter__btn">
              Subscribe
              <Icon name="chevron-right" size={16} />
            </button>
          </form>
          <p className="newsletter__hint">
            {submitted
              ? 'Thanks for subscribing! We will keep you updated.'
              : 'No spam. Unsubscribe anytime.'}
          </p>
        </div>
      </div>
    </div>
  )
}
