import { useState } from 'react'
import { Icon } from './Icons'
import { isWeb3FormsConfigured, submitWeb3Form } from '../services/formService'
import './NewsletterCard.css'

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export function NewsletterCard() {
  const [email, setEmail] = useState('')
  const [status, setStatus] = useState('idle')
  const [feedback, setFeedback] = useState('')

  const handleSubmit = async (event) => {
    event.preventDefault()

    const trimmedEmail = email.trim()
    if (!EMAIL_PATTERN.test(trimmedEmail)) {
      setStatus('error')
      setFeedback('Please enter a valid email address.')
      return
    }

    setStatus('submitting')
    setFeedback('')

    const result = await submitWeb3Form({
      subject: 'New Newsletter Subscription - Sklassics',
      fromName: 'Sklassics Website',
      replyTo: trimmedEmail,
      fields: {
        email: trimmedEmail,
        form_name: 'Newsletter',
        message: 'Please subscribe this email to Sklassics updates.',
      },
    })

    if (result.success) {
      setStatus('success')
      setFeedback('Thanks for subscribing! We will keep you updated.')
      setEmail('')
    } else {
      setStatus('error')
      setFeedback(result.message)
    }
  }

  const isSubmitting = status === 'submitting'
  const configured = isWeb3FormsConfigured()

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
          <form className="newsletter__form" onSubmit={handleSubmit} noValidate>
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
                onChange={(event) => {
                  setEmail(event.target.value)
                  if (status !== 'submitting') {
                    setStatus('idle')
                    setFeedback('')
                  }
                }}
                required
                disabled={isSubmitting}
              />
            </div>

            <button
              type="submit"
              className="btn-premium newsletter__btn"
              disabled={isSubmitting}
            >
              {isSubmitting ? 'Subscribing...' : 'Subscribe'}
              <Icon name="chevron-right" size={16} />
            </button>
          </form>

          {status === 'success' && (
            <p className="newsletter__hint newsletter__hint--success" role="status">
              {feedback}
            </p>
          )}
          {status === 'error' && (
            <p className="newsletter__hint newsletter__hint--error" role="alert">
              {feedback}
            </p>
          )}
          {status === 'idle' && (
            <p className="newsletter__hint">
              {configured
                ? 'No spam. Unsubscribe anytime.'
                : 'Newsletter delivery is not configured in this environment yet.'}
            </p>
          )}
        </div>
      </div>
    </div>
  )
}
