import { Link } from 'react-router-dom'

export function Contact() {
  return (
    <section className="contact-page">
      <title>Contact - Sklassics</title>
      <meta name="description" content="Get in touch with Sklassics - have a project in mind? Let's talk." />
      <div className="container">
        <div className="page-header">
          <h2>Get In Touch</h2>
          <p>Have a project in mind? Let's talk.</p>
        </div>

        <form className="contact-form" id="contactForm">
          <div className="form-row">
            <div className="form-group">
              <label htmlFor="name">Name</label>
              <input
                type="text"
                id="name"
                name="name"
                className="form-input"
                placeholder="Your name"
                required
              />
            </div>
            <div className="form-group">
              <label htmlFor="email">Email</label>
              <input
                type="email"
                id="email"
                name="email"
                className="form-input"
                placeholder="your@email.com"
                required
              />
            </div>
          </div>

          <div className="form-row">
            <div className="form-group full-width">
              <label htmlFor="subject">Subject</label>
              <input
                type="text"
                id="subject"
                name="subject"
                className="form-input"
                placeholder="Subject"
                required
              />
            </div>
          </div>

          <div className="form-group full-width">
            <label htmlFor="message">Message</label>
            <textarea
              id="message"
              name="message"
              className="form-textarea"
              rows="5"
              placeholder="Tell us about your project..."
              required
            ></textarea>
          </div>

          <button type="submit" className="btn-premium">
            Send Message
            <Icon name="arrow-right" size={18} />
          </button>
        </form>

        <div className="contact-info">
          <h3>Quick Contact</h3>
          <ul>
            <li>
              <span className="icon mail" aria-hidden="true" />
              <a href="mailto:info@sklassics.com">info@sklassics.com</a>
            </li>
            <li>
              <span className="icon phone" aria-hidden="true" />
              <a href="tel:+919392732341">+91 9392732341</a>
            </li>
            <li>
              <span className="icon pin" aria-hidden="true" />
              <span>Hyderabad, India</span>
            </li>
          </ul>
        </div>
      </div>
    </section>
  )
}