import { useState } from 'react'
import { Layout } from '../components/Layout'
import { PageHero } from '../components/PageHero'
import { CtaBanner } from '../components/CtaBanner'
import { Icon } from '../components/Icons'
import { CONTACT_FAQS } from '../data/pagesData'
import { submitWeb3Form } from '../services/formService'

const INITIAL_FORM = {
  fullName: '',
  email: '',
  phone: '',
  company: '',
  service: '',
  budget: '',
  details: '',
  consent: false,
}

export function Contact() {
  const [form, setForm] = useState(INITIAL_FORM)
  const [submitStatus, setSubmitStatus] = useState('idle')
  const [feedback, setFeedback] = useState('')
  const [openFaq, setOpenFaq] = useState(0)

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target
    setForm((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }))
    if (submitStatus !== 'submitting' && submitStatus !== 'idle') {
      setSubmitStatus('idle')
      setFeedback('')
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setSubmitStatus('submitting')
    setFeedback('')

    const result = await submitWeb3Form({
      subject: `New Project Inquiry: ${form.service || 'General'} - ${form.fullName}`,
      fromName: 'Sklassics Contact Form',
      replyTo: form.email.trim(),
      fields: {
        name: form.fullName.trim(),
        email: form.email.trim(),
        phone: form.phone.trim(),
        company: form.company.trim(),
        service: form.service,
        budget: form.budget,
        message: form.details.trim(),
        consent: form.consent ? 'Yes' : 'No',
        form_name: 'Contact Inquiry',
      },
    })

    if (result.success) {
      setSubmitStatus('success')
      setFeedback(
        'Inquiry sent successfully! Our team will respond within 24 business hours.'
      )
      setForm(INITIAL_FORM)
    } else {
      setSubmitStatus('error')
      setFeedback(result.message)
    }
  }

  return (
    <Layout>
      <PageHero
        breadcrumb="Contact"
        badge="Get in Touch"
        titleStart="Let's Build Something"
        titleAccent="Extraordinary"
        subtitle="Have a project idea, need a consultation, or want to explore our services? We're here to turn your vision into reality."
        quote="Your success is our mission — let's start the conversation."
        pills={['24hr Response', 'Global Clients', 'Dedicated Support']}
        primaryCta={{
          label: 'Chat on WhatsApp',
          href: 'https://wa.me/916305490580',
          external: true,
        }}
        secondaryCta={{
          label: 'Send Email',
          href: 'mailto:info@sklassics.com',
        }}
        previews={[
          {
            image: '/images/live/company-office-BTqlY8CG.jpg',
            label: 'Our Office',
            meta: 'Visit us in Hyderabad',
            icon: 'pin',
          },
          {
            image: '/images/live/team-photo-Bugx2gDC.jpg',
            label: 'Our Team',
            meta: 'Ready to help you',
            icon: 'users',
          },
        ]}
      />

      <section className="inner-section inner-section--alt">
        <div className="container">
          <div className="inner-grid inner-grid--4">
            {[
              { icon: 'code', title: 'Web Development', desc: 'Websites, web apps & e-commerce' },
              { icon: 'brain', title: 'AI Solutions', desc: 'ML, NLP, computer vision & more' },
              { icon: 'sparkles', title: 'Design Services', desc: 'UI/UX, branding & portfolios' },
              { icon: 'zap', title: 'Business Growth', desc: 'Consulting, strategy & support' },
            ].map((item) => (
              <article key={item.title} className="info-card">
                <span className="info-card__icon">
                  <Icon name={item.icon} size={20} />
                </span>
                <h3 className="info-card__title">{item.title}</h3>
                <p className="info-card__desc">{item.desc}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="inner-section">
        <div className="container">
          <div className="inner-header">
            <span className="section-badge">Contact</span>
            <h2 className="inner-title">Send Us a Message</h2>
            <p className="inner-subtitle">
              Fill out the form below and our team will get back to you within 24
              hours.
            </p>
          </div>

          <div className="contact-layout">
            <div className="contact-panel">
              <h3 className="contact-panel__title">Contact Information</h3>
              <p className="contact-intro">
                SKLASSICS TECHNOLOGIES PVT LTD is your trusted partner for web
                development, AI solutions, and digital innovation. Reach out
                anytime — we&apos;re happy to help.
              </p>
              <div className="contact-info-list">
                <div className="contact-info-row">
                  <span className="contact-info-row__icon">
                    <Icon name="mail" size={18} />
                  </span>
                  <div>
                    <p className="contact-info-row__label">Email</p>
                    <p className="contact-info-row__value">
                      <a href="mailto:info@sklassics.com">info@sklassics.com</a>
                    </p>
                  </div>
                </div>
                <div className="contact-info-row">
                  <span className="contact-info-row__icon">
                    <Icon name="phone" size={18} />
                  </span>
                  <div>
                    <p className="contact-info-row__label">Phone</p>
                    <p className="contact-info-row__value">
                      <a href="tel:6305490580">6305490580</a>
                    </p>
                  </div>
                </div>
                <div className="contact-info-row">
                  <span className="contact-info-row__icon">
                    <Icon name="whatsapp" size={18} />
                  </span>
                  <div>
                    <p className="contact-info-row__label">WhatsApp</p>
                    <p className="contact-info-row__value">
                      <a
                        href="https://wa.me/916305490580"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        6305490580
                      </a>
                    </p>
                  </div>
                </div>
                <div className="contact-info-row">
                  <span className="contact-info-row__icon">
                    <Icon name="award" size={18} />
                  </span>
                  <div>
                    <p className="contact-info-row__label">Office Hours</p>
                    <p className="contact-info-row__value">
                      Mon–Sat, 10:00 AM – 7:00 PM
                    </p>
                  </div>
                </div>
                <div className="contact-info-row">
                  <span className="contact-info-row__icon">
                    <Icon name="pin" size={18} />
                  </span>
                  <div>
                    <p className="contact-info-row__label">Location</p>
                    <p className="contact-info-row__value">
                      Rajiv Enclave, Kapra, Yapral, ECIL, Hyderabad, Telangana —
                      500062
                    </p>
                  </div>
                </div>
              </div>

              <ul className="contact-bullets">
                <li>✓ 50+ Projects Delivered</li>
                <li>✓ Trusted by 40+ Businesses</li>
                <li>✓ 24-Hour Response Time</li>
                <li>✓ Post-Launch Support</li>
              </ul>
            </div>

            <div className="contact-panel">
              <h3 className="contact-panel__title">Tell Us About Your Project</h3>
              <p className="contact-intro">
                Fill in the details and we&apos;ll reach out with the best
                solution.
              </p>
              <form className="contact-form" onSubmit={handleSubmit}>
                <div className="form-grid">
                  <div className="form-field">
                    <label htmlFor="fullName">Full Name *</label>
                    <input
                      id="fullName"
                      name="fullName"
                      type="text"
                      required
                      placeholder="John Doe"
                      value={form.fullName}
                      onChange={handleChange}
                    />
                  </div>
                  <div className="form-field">
                    <label htmlFor="email">Email *</label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      required
                      placeholder="you@email.com"
                      value={form.email}
                      onChange={handleChange}
                    />
                  </div>
                  <div className="form-field">
                    <label htmlFor="phone">Phone *</label>
                    <input
                      id="phone"
                      name="phone"
                      type="tel"
                      required
                      placeholder="+91 XXXXX XXXXX"
                      value={form.phone}
                      onChange={handleChange}
                    />
                  </div>
                  <div className="form-field">
                    <label htmlFor="company">Company</label>
                    <input
                      id="company"
                      name="company"
                      type="text"
                      placeholder="Your company name"
                      value={form.company}
                      onChange={handleChange}
                    />
                  </div>
                  <div className="form-field">
                    <label htmlFor="service">Service Needed *</label>
                    <select
                      id="service"
                      name="service"
                      required
                      value={form.service}
                      onChange={handleChange}
                    >
                      <option value="">Select service</option>
                      <option value="Web Design & Development">
                        Web Design &amp; Development
                      </option>
                      <option value="AI & Data Science Solutions">
                        AI &amp; Data Science Solutions
                      </option>
                      <option value="Mobile App Development">
                        Mobile App Development
                      </option>
                      <option value="Wedding Platform Services">
                        Wedding Platform Services
                      </option>
                      <option value="Portfolio & Profile Design">
                        Portfolio &amp; Profile Design
                      </option>
                      <option value="Business Consulting">
                        Business Consulting
                      </option>
                      <option value="Other">Other</option>
                    </select>
                  </div>
                  <div className="form-field">
                    <label htmlFor="budget">Budget Range</label>
                    <select
                      id="budget"
                      name="budget"
                      value={form.budget}
                      onChange={handleChange}
                    >
                      <option value="">Select range</option>
                      <option value="Under ₹25,000">Under ₹25,000</option>
                      <option value="₹25,000 – ₹50,000">₹25,000 – ₹50,000</option>
                      <option value="₹50,000 – ₹1,00,000">₹50,000 – ₹1,00,000</option>
                      <option value="₹1,00,000 – ₹5,00,000">₹1,00,000 – ₹5,00,000</option>
                      <option value="₹5,00,000+">₹5,00,000+</option>
                    </select>
                  </div>
                </div>

                <div className="form-field">
                  <label htmlFor="details">Project Details *</label>
                  <textarea
                    id="details"
                    name="details"
                    required
                    placeholder="Describe your project goals, requirements, and timeline..."
                    value={form.details}
                    onChange={handleChange}
                  />
                </div>

                <label className="form-checkbox">
                  <input
                    type="checkbox"
                    name="consent"
                    required
                    checked={form.consent}
                    onChange={handleChange}
                  />
                  <span>
                    I agree to be contacted by SKLASSICS TECHNOLOGIES regarding
                    my inquiry.
                  </span>
                </label>

                {submitStatus === 'success' && (
                  <div className="form-success" role="status">
                    {feedback}
                  </div>
                )}
                {submitStatus === 'error' && (
                  <div className="form-error" role="alert">
                    {feedback}
                  </div>
                )}

                <button
                  type="submit"
                  className="btn-premium btn-premium--lg"
                  disabled={submitStatus === 'submitting'}
                >
                  {submitStatus === 'submitting' ? 'Sending Inquiry...' : 'Submit Inquiry'}
                  <Icon name="arrow-right" size={18} />
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      <section className="inner-section inner-section--alt">
        <div className="container">
          <div className="inner-header">
            <span className="section-badge">FAQ</span>
            <h2 className="inner-title">Frequently Asked Questions</h2>
          </div>

          <div className="faq-list">
            {CONTACT_FAQS.map((item, index) => {
              const isOpen = openFaq === index
              return (
                <div key={item.q} className="faq-item">
                  <button
                    type="button"
                    className="faq-item__btn"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaq(isOpen ? -1 : index)}
                  >
                    <span>{item.q}</span>
                    <span>{isOpen ? '−' : '+'}</span>
                  </button>
                  {isOpen && <p className="faq-item__answer">{item.a}</p>}
                </div>
              )
            })}
          </div>
        </div>
      </section>

      <CtaBanner
        title="Ready to Get Started?"
        subtitle="Whether it's a website, AI solution, or business consultation — we're just a message away."
        primaryCta={{
          label: 'Chat on WhatsApp',
          href: 'https://wa.me/916305490580',
          external: true,
        }}
        secondaryCta={{ label: 'Explore Our Work', href: '/works' }}
      />
    </Layout>
  )
}
