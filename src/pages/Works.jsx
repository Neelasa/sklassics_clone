import { useMemo, useState } from 'react'
import { Layout } from '../components/Layout'
import { PageHero } from '../components/PageHero'
import { FilterBar } from '../components/FilterBar'
import { FeatureCard } from '../components/FeatureCard'
import { CtaBanner } from '../components/CtaBanner'
import { Icon } from '../components/Icons'
import {
  WORKS_CATEGORIES,
  WORKS_ITEMS,
  WORKS_MORE,
  WORKS_PROCESS,
} from '../data/pagesData'

export function Works() {
  const [category, setCategory] = useState('All')

  const filtered = useMemo(
    () =>
      category === 'All'
        ? WORKS_ITEMS
        : WORKS_ITEMS.filter((item) => item.category === category),
    [category]
  )

  return (
    <Layout>
      <PageHero
        breadcrumb="Works"
        badge="Our Portfolio"
        titleStart="Websites & Apps We've"
        titleAccent="Designed & Built"
        subtitle="From hostels to fintech, AI platforms to ride-sharing — explore the diverse range of web solutions we've crafted for our clients."
        quote="Turning visions into high-performance digital products"
        primaryCta={{ label: 'Start a Project', href: '/contact' }}
        secondaryCta={{ label: 'View Designs', href: '/web-designs' }}
        stats={[
          { value: '12+', label: 'Projects' },
          { value: '8+', label: 'Industries' },
          { value: '100%', label: 'Client Satisfaction' },
        ]}
        previews={[
          {
            image: '/images/live/w1-hostel-CZ7H-BxV.jpg',
            label: 'Hostel Booking',
            meta: 'Full-stack platform',
          },
          {
            image: '/images/live/w2-hotel-CikahrW2.jpg',
            label: 'Hotel Website',
            meta: 'Luxury booking site',
          },
          {
            image: '/images/live/w7-ecommerce-lzLzR1QV.jpg',
            label: 'E-Commerce',
            meta: 'Shopping platform',
          },
          {
            image: '/images/live/w9-realestate-DdjgZlja.jpg',
            label: 'Real Estate',
            meta: 'Property listings',
          },
        ]}
      />

      <section className="inner-section inner-section--alt">
        <div className="container">
          <div className="inner-header">
            <span className="section-badge">Projects</span>
            <h2 className="inner-title">Featured Works</h2>
            <p className="inner-subtitle">
              Each project is crafted with attention to detail, performance, and
              user experience.
            </p>
          </div>

          <FilterBar
            categories={WORKS_CATEGORIES}
            activeCategory={category}
            onSelectCategory={setCategory}
          />

          <div className="inner-grid">
            {filtered.map((item) => (
              <article key={item.title} className="info-card">
                <div className="info-card__media">
                  <img
                    src={item.image}
                    alt={item.title}
                    loading="lazy"
                    decoding="async"
                  />
                  <span className="info-card__media-badge">
                    <span
                      aria-hidden="true"
                      style={{
                        display: 'inline-block',
                        width: 6,
                        height: 6,
                        borderRadius: '50%',
                        marginRight: 6,
                        background:
                          item.status === 'Live' ? '#4ade80' : '#93c5fd',
                      }}
                    />
                    {item.status}
                  </span>
                  <span className="info-card__media-meta">{item.year}</span>
                </div>
                <p className="info-card__eyebrow">{item.category}</p>
                <h3 className="info-card__title">{item.title}</h3>
                <p className="info-card__subtitle">{item.subtitle}</p>
                <p className="info-card__desc">{item.desc}</p>
                <div className="info-card__tags">
                  {item.tags.map((tag) => (
                    <span key={tag} className="tag-pill">
                      {tag}
                    </span>
                  ))}
                </div>
              </article>
            ))}

            <a
              href={WORKS_MORE.href}
              target="_blank"
              rel="noopener noreferrer"
              className="explore-more-card"
            >
              <span className="explore-more-card__eyebrow">
                <Icon name="external" size={15} />
                {WORKS_MORE.eyebrow}
              </span>
              <span className="explore-more-card__title">
                {WORKS_MORE.title}
              </span>
              <span className="explore-more-card__text">{WORKS_MORE.desc}</span>
              <span className="info-card__link">
                Visit sklassicsworks.com
                <Icon name="arrow-right" size={15} />
              </span>
            </a>
          </div>
        </div>
      </section>

      <section className="inner-section">
        <div className="container">
          <div className="inner-header">
            <span className="section-badge">Process</span>
            <h2 className="inner-title">How We Build</h2>
            <p className="inner-subtitle">
              Our proven development process ensures quality delivery every time.
            </p>
          </div>
          <div className="inner-grid inner-grid--4">
            {WORKS_PROCESS.map((step) => (
              <FeatureCard key={step.number} {...step} />
            ))}
          </div>
        </div>
      </section>

      <CtaBanner
        title="Have a Project in Mind?"
        subtitle="Let's bring your idea to life with a stunning, high-performance website or web application."
        primaryCta={{ label: 'Start a Project', href: '/contact' }}
      />
    </Layout>
  )
}
