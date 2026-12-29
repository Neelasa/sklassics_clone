import { useState } from 'react'
import { Layout } from '../components/Layout'
import { PageHero } from '../components/PageHero'
import { FilterBar } from '../components/FilterBar'
import { FeatureCard } from '../components/FeatureCard'
import { CtaBanner } from '../components/CtaBanner'
import { Icon } from '../components/Icons'
import {
  ABOUT_APPROACH,
  ABOUT_DIFFERENT,
  ABOUT_GALLERY,
  ABOUT_HIGHLIGHTS,
  ABOUT_PRESENCE_PREVIEWS,
  ABOUT_STORY,
  ABOUT_STRENGTHS,
  ABOUT_VALUES,
  ABOUT_WHY_CHOOSE_US,
  ABOUT_WORKSHOP_GALLERY,
} from '../data/pagesData'

const GALLERY_TABS = ['All', 'Office', 'Team', 'Workshop', 'Events']

const BUSINESS_ROWS = [
  { label: 'Company', value: 'SKLASSICS TECHNOLOGIES PVT LTD' },
  { label: 'Email', value: 'info@sklassics.com', href: 'mailto:info@sklassics.com' },
  { label: 'Phone', value: '6305490580', href: 'tel:6305490580' },
  {
    label: 'Address',
    value:
      'H.no 1-3-20/1/34, Rajiv Enclave, Kapra, Yapral, ECIL, Hyderabad, Secunderabad, Telangana, India — 500062',
  },
  {
    label: 'Business Summary',
    value:
      'SKLASSICS TECHNOLOGIES PVT LTD is a professional technology and services company offering web development, digital design, wedding platforms, portfolio solutions, and comprehensive business services.',
  },
]

export function About() {
  const [galleryTab, setGalleryTab] = useState('All')
  const previews = ABOUT_PRESENCE_PREVIEWS
  const filteredGallery =
    galleryTab === 'All'
      ? ABOUT_WORKSHOP_GALLERY
      : ABOUT_WORKSHOP_GALLERY.filter((item) => item.category === galleryTab)

  return (
    <Layout>
      <PageHero
        breadcrumb="About Us"
        badge="About Us"
        titleStart="About"
        titleAccent="SKLASSICS TECHNOLOGIES"
        titleEnd="PVT LTD"
        subtitle="A trusted technology and service brand delivering innovative digital solutions, creative designs, and professional business services across India."
        primaryCta={{ label: 'Get In Touch', href: '/contact' }}
        secondaryCta={{ label: 'Explore Our Work', href: '/works' }}
        stats={[
          { value: '50+', label: 'Projects Delivered' },
          { value: '30+', label: 'Happy Clients' },
          { value: '3+', label: 'Years Experience' },
          { value: '100%', label: 'Client Satisfaction' },
        ]}
        previews={previews}
      />

      <section className="inner-section inner-section--alt">
        <div className="container">
          <div className="inner-header">
            <span className="section-badge">Introduction</span>
            <h2 className="inner-title">Who We Are</h2>
            <p className="inner-subtitle">
              Innovative, reliable, modern, and customer-focused — that&apos;s the
              foundation of everything we do.
            </p>
          </div>
          <div className="inner-prose">
            <p>
              SKLASSICS TECHNOLOGIES PVT LTD is a forward-thinking technology
              company committed to transforming ideas into impactful digital
              experiences. We specialize in professional web design, software
              development, wedding platforms, portfolio creation, and comprehensive
              business solutions.
            </p>
            <p>
              Quality, trust, and customer satisfaction are the pillars of our
              business. We believe in building lasting relationships with our
              clients through transparent communication, reliable delivery, and
              solutions that genuinely make a difference.
            </p>
          </div>
        </div>
      </section>

      <section className="inner-section">
        <div className="container">
          <div className="inner-header">
            <span className="section-badge">Profile</span>
            <h2 className="inner-title">Our Company Profile</h2>
            <p className="inner-subtitle">
              Everything you need to know about SKLASSICS TECHNOLOGIES PVT LTD at
              a glance.
            </p>
          </div>
          <div className="inner-grid inner-grid--3">
            <article className="info-card">
              <span className="info-card__icon">
                <Icon name="briefcase" size={20} />
              </span>
              <h3 className="info-card__title">Company Name</h3>
              <p className="info-card__desc">SKLASSICS TECHNOLOGIES PVT LTD</p>
            </article>
            <article className="info-card">
              <span className="info-card__icon">
                <Icon name="pin" size={20} />
              </span>
              <h3 className="info-card__title">Registered Office</h3>
              <p className="info-card__desc">
                H.no 1-3-20/1/34, Rajiv Enclave, Kapra, Yapral, ECIL, Hyderabad,
                Secunderabad, Telangana, India — 500062
              </p>
            </article>
            <article className="info-card">
              <span className="info-card__icon">
                <Icon name="mail" size={20} />
              </span>
              <h3 className="info-card__title">Get in Touch</h3>
              <p className="info-card__desc">
                <a href="mailto:info@sklassics.com" className="inline-link">
                  info@sklassics.com
                </a>
                <br />
                <a href="tel:6305490580" className="inline-link">
                  6305490580
                </a>
              </p>
            </article>
          </div>
        </div>
      </section>

      <section className="inner-section inner-section--alt">
        <div className="container">
          <div className="inner-header">
            <span className="section-badge">Journey</span>
            <h2 className="inner-title">Our Story</h2>
            <p className="inner-subtitle">
              From a bold idea to a trusted technology brand — here&apos;s how we
              got here.
            </p>
          </div>
          <div className="inner-grid inner-grid--4">
            {ABOUT_STORY.map((item) => (
              <article key={item.step} className="info-card">
                <span className="info-card__step">{item.step}</span>
                <h3 className="info-card__title">{item.title}</h3>
                <p className="info-card__desc">{item.desc}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="inner-section">
        <div className="container">
          <div className="inner-grid inner-grid--2">
            <article className="info-card">
              <span className="info-card__icon">
                <Icon name="zap" size={20} />
              </span>
              <h3 className="info-card__title">Our Mission</h3>
              <p className="info-card__desc">
                To empower businesses and individuals with innovative, reliable,
                and high-quality digital solutions that drive growth, build trust,
                and create lasting impact in the modern digital landscape.
              </p>
            </article>
            <article className="info-card">
              <span className="info-card__icon">
                <Icon name="globe" size={20} />
              </span>
              <h3 className="info-card__title">Our Vision</h3>
              <p className="info-card__desc">
                To become a globally recognized technology brand known for
                excellence, creativity, and customer-centric innovation — setting
                new standards in digital services and business solutions.
              </p>
            </article>
          </div>
        </div>
      </section>

      <section className="inner-section inner-section--alt">
        <div className="container">
          <div className="inner-header">
            <span className="section-badge">Principles</span>
            <h2 className="inner-title">Our Values</h2>
            <p className="inner-subtitle">
              The core principles that guide every project and every relationship.
            </p>
          </div>
          <div className="inner-grid">
            {ABOUT_VALUES.map((val) => (
              <article key={val.title} className="info-card">
                <span className="info-card__icon">
                  <Icon name={val.icon} size={20} />
                </span>
                <h3 className="info-card__title">{val.title}</h3>
                <p className="info-card__desc">{val.desc}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="inner-section">
        <div className="container">
          <div className="inner-header">
            <span className="section-badge">Advantage</span>
            <h2 className="inner-title">Why Choose Us</h2>
            <p className="inner-subtitle">What sets us apart from the rest.</p>
          </div>
          <div className="inner-grid inner-grid--4">
            {ABOUT_WHY_CHOOSE_US.map((item) => (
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

      <section className="inner-section inner-section--alt">
        <div className="container">
          <div className="inner-header">
            <span className="section-badge">Unique</span>
            <h2 className="inner-title">What Makes Us Different</h2>
            <p className="inner-subtitle">
              A blend of creativity, technology, and unwavering commitment to your
              success.
            </p>
          </div>
          <div className="inner-grid inner-grid--4">
            {ABOUT_DIFFERENT.map((item) => (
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

      <section className="inner-section inner-section--tight inner-section--alt">
        <div className="container">
          <div className="inner-header">
            <span className="section-badge">Strengths</span>
            <h2 className="inner-title">Our Strengths</h2>
          </div>
          <div className="inner-grid inner-grid--4">
            {ABOUT_STRENGTHS.map((item) => (
              <div key={item.label} className="metric-tile">
                <span className="metric-tile__value">{item.value}</span>
                <span className="metric-tile__label">{item.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="inner-section inner-section--tight">
        <div className="container">
          <div className="inner-header">
            <span className="section-badge">Highlights</span>
            <h2 className="inner-title">Company Highlights</h2>
            <p className="inner-subtitle">
              Key pillars that define our approach and success.
            </p>
          </div>
          <div className="chip-list">
            {ABOUT_HIGHLIGHTS.map((item) => (
              <span key={item.title} className="chip-item chip-item--icon">
                <Icon name={item.icon} size={16} />
                {item.title}
              </span>
            ))}
          </div>
        </div>
      </section>

      <section className="inner-section inner-section--alt">
        <div className="container">
          <div className="inner-header">
            <span className="section-badge">Life at Sklassics</span>
            <h2 className="inner-title">Our Company &amp; Workshops</h2>
            <p className="inner-subtitle">
              A glimpse into our office, team culture, workshops, and events that
              shape SKLASSICS.
            </p>
          </div>
          <FilterBar
            categories={GALLERY_TABS}
            activeCategory={galleryTab}
            onSelectCategory={setGalleryTab}
          />
          <div className="gallery-grid">
            {filteredGallery.map((item) => (
              <figure key={item.title} className="gallery-item">
                <img src={item.image} alt={item.title} loading="lazy" />
                <figcaption className="gallery-item__caption">
                  <span className="gallery-item__category">{item.category}</span>
                  <span className="gallery-item__title">{item.title}</span>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <section className="inner-section">
        <div className="container">
          <div className="inner-header">
            <span className="section-badge">Gallery</span>
            <h2 className="inner-title">Moments, Projects &amp; Presence</h2>
            <p className="inner-subtitle">
              A visual showcase of our work, projects, and creative journey.
            </p>
          </div>
          <div className="gallery-grid">
            {ABOUT_GALLERY.map((item) => (
              <figure key={item.title} className="gallery-item">
                <img src={item.image} alt={item.title} loading="lazy" />
                <figcaption className="gallery-item__caption">
                  <span className="gallery-item__title">{item.title}</span>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <section className="inner-section inner-section--alt">
        <div className="container">
          <div className="inner-header">
            <span className="section-badge">Showcase</span>
            <h2 className="inner-title">Company Profile Showcase</h2>
          </div>
          <div className="showcase-panel">
            <div className="showcase-panel__media">
              <img
                src="/images/live/company-office-BTqlY8CG.jpg"
                alt="Sklassics office space"
                loading="lazy"
              />
            </div>
            <div>
              <h3 className="showcase-panel__title">
                SKLASSICS TECHNOLOGIES PVT LTD
              </h3>
              <p className="showcase-panel__text">
                We are a dynamic technology company specializing in web
                development, digital design, wedding platforms, and comprehensive
                business solutions.
              </p>
              <p className="showcase-panel__text">
                From startups to established enterprises, we partner with
                businesses of all sizes to create digital experiences that leave a
                lasting impression.
              </p>
              <div className="chip-list chip-list--start">
                {['Digital Presence', 'Fast Delivery', 'Verified Quality', '24/7 Support'].map(
                  (feature) => (
                    <span key={feature} className="chip-item">
                      {feature}
                    </span>
                  )
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="inner-section">
        <div className="container">
          <div className="inner-header">
            <span className="section-badge">Process</span>
            <h2 className="inner-title">Our Approach</h2>
            <p className="inner-subtitle">
              A proven 4-step process that ensures professionalism and innovation
              at every stage.
            </p>
          </div>
          <div className="inner-grid inner-grid--4">
            {ABOUT_APPROACH.map((step) => (
              <FeatureCard key={step.number} {...step} />
            ))}
          </div>
        </div>
      </section>

      <section className="inner-section inner-section--alt">
        <div className="container">
          <div className="inner-header">
            <span className="section-badge">Brand</span>
            <h2 className="inner-title">Meet Our Identity</h2>
          </div>
          <div className="inner-prose">
            <p>
              SKLASSICS TECHNOLOGIES PVT LTD is more than a company — it&apos;s a
              promise of quality, a beacon of innovation, and a partner you can
              trust. We bring a unique blend of professionalism and warmth to every
              project.
            </p>
          </div>
        </div>
      </section>

      <section className="inner-section">
        <div className="container">
          <div className="quote-card">
            <p className="quote-card__text">
              &ldquo;Technology is best when it brings people together — and
              that&apos;s exactly what we strive to do.&rdquo;
            </p>
            <p className="quote-card__author">
              — SKLASSICS TECHNOLOGIES PVT LTD
            </p>
          </div>
        </div>
      </section>

      <section className="inner-section inner-section--alt">
        <div className="container">
          <div className="inner-header">
            <span className="section-badge">Location</span>
            <h2 className="inner-title">Our Presence</h2>
          </div>
          <div className="highlight-banner">
            <h2 className="highlight-banner__title">Hyderabad, Telangana</h2>
            <p className="highlight-banner__text">
              Proudly based in the heart of India&apos;s technology hub, serving
              clients across the nation and beyond.
            </p>
          </div>
        </div>
      </section>

      <section className="inner-section">
        <div className="container">
          <div className="inner-header">
            <span className="section-badge">Overview</span>
            <h2 className="inner-title">Business Profile</h2>
            <p className="inner-subtitle">
              A comprehensive overview of our company.
            </p>
          </div>
          <div className="profile-table">
            {BUSINESS_ROWS.map((row) => (
              <div key={row.label} className="profile-row">
                <span className="profile-row__label">{row.label}</span>
                <span className="profile-row__value">
                  {row.href ? (
                    <a href={row.href} className="inline-link">
                      {row.value}
                    </a>
                  ) : (
                    row.value
                  )}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="inner-section inner-section--tight inner-section--alt">
        <div className="container">
          <div className="chip-list">
            <span className="chip-item chip-item--icon">
              <Icon name="pin" size={16} />
              Hyderabad, Telangana, India
            </span>
            <a href="mailto:info@sklassics.com" className="chip-item chip-item--icon">
              <Icon name="mail" size={16} />
              info@sklassics.com
            </a>
            <a href="tel:6305490580" className="chip-item chip-item--icon">
              <Icon name="phone" size={16} />
              6305490580
            </a>
          </div>
        </div>
      </section>

      <CtaBanner
        title="Ready to Build Something"
        titleAccent="Amazing?"
        subtitle="Let's connect and explore how we can bring your vision to life with innovation, quality, and trust."
        primaryCta={{ label: 'Contact Us', href: '/contact' }}
        secondaryCta={{ label: 'Explore Services', href: '/#categories' }}
      />
    </Layout>
  )
}
