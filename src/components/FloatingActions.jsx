import { useEffect, useState } from 'react'
import { Icon } from './Icons'
import './FloatingActions.css'

export function FloatingActions() {
  const [showTop, setShowTop] = useState(false)

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 300)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <div className="floating-actions">
      {showTop && (
        <button
          type="button"
          className="floating-actions__btn floating-actions__btn--top"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          aria-label="Back to top"
        >
          <Icon name="arrow-up" size={18} />
        </button>
      )}
      <a
        href="https://wa.me/919392732341"
        target="_blank"
        rel="noopener noreferrer"
        className="floating-actions__btn floating-actions__btn--whatsapp"
        aria-label="Chat on WhatsApp"
      >
        <Icon name="whatsapp" size={26} />
      </a>
    </div>
  )
}
