import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { Layout } from '../components/Layout'
import { PageHero } from '../components/PageHero'
import { FilterBar } from '../components/FilterBar'
import { FeatureCard } from '../components/FeatureCard'
import { CtaBanner } from '../components/CtaBanner'
import { Icon } from '../components/Icons'
import {
  WEDDING_BENEFITS,
  WEDDING_EXPLORE,
  WEDDING_OTHER_WORKS,
  WEDDING_PLATFORMS,
  WEDDING_PROCESS,
  WEDDING_REVIEWS,
  WEDDING_SERVICES,
  WEDDING_TABS,
  WEDDING_TEMPLATES,
  WEDDING_WEBSITE_BENEFITS,
} from '../data/pagesData'

const WEDDING_STATS = [
  { value: '120+', label: 'Wedding Platforms Listed' },
  { value: '25K+', label: 'Happy Visitors' },
  { value: '85+', label: 'Partner Services' },
  { value: '3.2K+', label: 'Consultation Requests' },
]

const COMMUNITIES = [
  {
    title: 'Hindu Weddings',
    desc: 'Discover platforms celebrating rich traditions, vibrant ceremonies, and cultural heritage.',
    icon: 'heart',
  },
  {
    title: 'Muslim Weddings',
    desc: 'Explore platforms honoring elegant nikah traditions and faith-based matchmaking.',
    icon: 'sparkles',
  },
  {
    title: 'Christian Weddings',
    desc: 'Find platforms for beautiful church ceremonies, receptions, and celebration planning.',
    icon: 'award',
  },
]

export function Wedding() {
  const [tab, setTab] = useState('All')
  const [search, setSearch] = useState('')

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase()
    return WEDDING_PLATFORMS.filter((item) => {
      const matchTab = tab === 'All' || item.community === tab
      const matchQ =
        !q ||
        item.title.toLowerCase().includes(q) ||
        item.desc.toLowerCase().includes(q) ||
        item.community.toLowerCase().includes(q)
      return matchTab && matchQ
    })
  }, [tab, search])

  return (
    <Layout>
      <PageHero
        breadcrumb="Wedding"
        badge="Your Wedding Journey Starts Here"
        titleStart="Find the Perfect"
        titleAccent="Wedding Platform"
        subtitle="Helping you discover the best wedding platforms and support services in one place."
        pills={['Verified Platforms', 'Multi-Faith', '24/7 Support']}
        primaryCta={{ label: 'Explore Websites', href: '#wedding-sites' }}
        secondaryCta={{ label: 'Contact Us', href: '/contact' }}
        stats={[
          { value: '25K+', label: 'Happy Couples' },
          { value: '120+', label: 'Platforms' },
        ]}
        previews={[
          { image: '/images/live/hero-couple-Dmz6NWiw.jpg', label: 'Wedding couple' },
          { image: '/images/live/hero-flowers-1yyL2M9k.jpg', label: 'Wedding flowers' },
          { image: '/images/live/hero-rings-mx4Kt7dL.jpg', label: 'Wedding rings' },
          { image: '/images/live/hero-venue-O27ZUVN0.jpg', label: 'Wedding venue' },
        ]}
      />

      <section className="inner-section inner-section--alt">
        <div className="container">
          <div className="inner-header">
            <span className="section-badge">Designs</span>
            <h2 className="inner-title">Customize Your Design</h2>
            <p className="inner-subtitle">
              Pick a premium wedding website template and make it yours —
              personalized to reflect your love story.
            </p>
          </div>
          <div className="inner-grid">
            {WEDDING_TEMPLATES.map((tpl) => (
              <a
                key={tpl.title}
                href={tpl.href}
                target="_blank"
                rel="noopener noreferrer"
                className="info-card info-card--link"
              >
                <div className="info-card__media">
                  <img
                    src={tpl.image}
                    alt={tpl.title}
                    loading="lazy"
                    decoding="async"
                  />
                  {tpl.badge && (
                    <span className="info-card__media-badge info-card__media-badge--accent">
                      {tpl.badge}
                    </span>
                  )}
                </div>
                <h3 className="info-card__title">{tpl.title}</h3>
                <p className="info-card__desc">{tpl.desc}</p>
                <div className="info-card__footer">
                  <span className="info-card__visit">
                    View Live
                    <Icon name="arrow-right" size={15} />
                  </span>
                  <span className="info-card__round-arrow" aria-hidden="true">
                    <Icon name="external" size={15} />
                  </span>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      <section className="inner-section inner-section--tight inner-section--alt">
        <div className="container">
          <div className="inner-grid inner-grid--4">
            {WEDDING_STATS.map((stat) => (
              <div key={stat.label} className="metric-tile">
                <span className="metric-tile__value">{stat.value}</span>
                <span className="metric-tile__label">{stat.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="inner-section">
        <div className="container">
          <div className="inner-header">
            <span className="section-badge">Explore</span>
            <h2 className="inner-title">What You Can Explore</h2>
            <p className="inner-subtitle">
              Everything you need to plan your dream wedding, organized for easy
              discovery.
            </p>
          </div>
          <div className="inner-grid inner-grid--4">
            {WEDDING_EXPLORE.map((item) => (
              <article key={item.title} className="info-card">
                <span className="info-card__icon">
                  <Icon name={item.icon} size={22} />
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
            <span className="section-badge">For You</span>
            <h2 className="inner-title">Who This Platform Is For</h2>
            <p className="inner-subtitle">
              Whether you&apos;re a bride, groom, family member, or wedding
              planner — we&apos;ve got you covered.
            </p>
          </div>
          <div className="chip-list">
            {['Brides', 'Grooms', 'Families', 'Wedding Planners', 'Event Coordinators'].map(
              (role) => (
                <span key={role} className="chip-item">
                  {role}
                </span>
              )
            )}
          </div>
        </div>
      </section>

      <section className="inner-section">
        <div className="container">
          <div className="highlight-banner">
            <h2 className="highlight-banner__title">
              Multi-faith wedding support made simple
            </h2>
            <p className="highlight-banner__text">
              We respectfully serve Hindu, Muslim, Christian, interfaith, and all
              wedding traditions with curated resources and services.
            </p>
          </div>
        </div>
      </section>

      <section id="wedding-sites" className="inner-section inner-section--alt">
        <div className="container">
          <div className="inner-header">
            <span className="section-badge">Discover</span>
            <h2 className="inner-title">Community Wedding Platforms</h2>
            <p className="inner-subtitle">
              Respectfully presenting curated wedding platforms across Hindu,
              Muslim, and Christian communities.
            </p>
          </div>

          <div className="inner-grid inner-grid--3 wedding-communities">
            {COMMUNITIES.map((community) => (
              <article key={community.title} className="info-card">
                <span className="info-card__icon">
                  <Icon name={community.icon} size={22} />
                </span>
                <h3 className="info-card__title">{community.title}</h3>
                <p className="info-card__desc">{community.desc}</p>
              </article>
            ))}
          </div>

          <FilterBar
            categories={WEDDING_TABS}
            activeCategory={tab}
            onSelectCategory={setTab}
            searchValue={search}
            onSearchChange={setSearch}
            searchPlaceholder="Search platforms..."
          />

          {filtered.length === 0 ? (
            <p className="empty-state">No wedding platforms matched your search.</p>
          ) : (
            <div className="inner-grid">
              {filtered.map((item) => (
                <a
                  key={item.title}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="info-card info-card--link"
                >
                  <div className="info-card__media">
                    <img
                      src={item.image}
                      alt={item.title}
                      loading="lazy"
                      decoding="async"
                    />
                    {item.badge && (
                      <span className="info-card__media-badge info-card__media-badge--accent">
                        {item.badge}
                      </span>
                    )}
                    <span className="info-card__media-meta">
                      {item.community}
                    </span>
                  </div>
                  <h3 className="info-card__title">{item.title}</h3>
                  <p className="info-card__desc">{item.desc}</p>
                  <div className="info-card__footer">
                    <span className="info-card__visit">
                      Visit Website
                      <Icon name="arrow-right" size={15} />
                    </span>
                    <span className="info-card__round-arrow" aria-hidden="true">
                      <Icon name="external" size={15} />
                    </span>
                  </div>
                </a>
              ))}
            </div>
          )}
        </div>
      </section>

      <section className="inner-section">
        <div className="container">
          <div className="inner-header">
            <span className="section-badge">Services</span>
            <h2 className="inner-title">Services Available Through These Platforms</h2>
            <p className="inner-subtitle">
              From matchmaking to venue discovery — these wedding platforms offer
              a comprehensive range of services.
            </p>
          </div>
          <div className="chip-list">
            {WEDDING_SERVICES.map((service) => (
              <span key={service} className="chip-item">
                {service}
              </span>
            ))}
          </div>
        </div>
      </section>

      <section className="inner-section inner-section--alt">
        <div className="container">
          <div className="inner-header">
            <span className="section-badge">Benefits</span>
            <h2 className="inner-title">Why Choose Our Wedding Discovery Platform</h2>
            <p className="inner-subtitle">
              We make finding the right wedding resources effortless and
              trustworthy.
            </p>
          </div>
          <div className="inner-grid inner-grid--3">
            {WEDDING_BENEFITS.map((item) => (
              <article key={item.title} className="info-card">
                <span className="info-card__icon">
                  <Icon name={item.icon} size={22} />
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
            <span className="section-badge">Process</span>
            <h2 className="inner-title">Our Process</h2>
            <p className="inner-subtitle">
              From discovery to celebration — here&apos;s how we help you plan your
              dream wedding.
            </p>
          </div>
          <div className="inner-grid inner-grid--4">
            {WEDDING_PROCESS.map((step) => (
              <FeatureCard key={step.number} {...step} />
            ))}
          </div>
        </div>
      </section>

      <section className="inner-section inner-section--alt">
        <div className="container">
          <div className="inner-header">
            <span className="section-badge">Services</span>
            <h2 className="inner-title">Other Wedding-Related Works</h2>
            <p className="inner-subtitle">
              Beyond platform discovery, we offer a range of creative wedding
              services.
            </p>
          </div>
          <div className="inner-grid inner-grid--3">
            {WEDDING_OTHER_WORKS.map((item) => (
              <article key={item.title} className="info-card">
                <span className="info-card__icon">
                  <Icon name={item.icon} size={22} />
                </span>
                <h3 className="info-card__title">{item.title}</h3>
                <p className="info-card__desc">{item.desc}</p>
              </article>
            ))}
          </div>
          <div className="inner-actions">
            <Link to="/works" className="btn-premium">
              View All Works
              <Icon name="arrow-right" size={16} />
            </Link>
          </div>
        </div>
      </section>

      <section className="inner-section">
        <div className="container">
          <div className="inner-header">
            <span className="section-badge">Reviews</span>
            <h2 className="inner-title">What Couples Are Saying</h2>
            <p className="inner-subtitle">
              Real experiences from couples who found their perfect wedding
              resources through our platform.
            </p>
          </div>
          <div className="inner-grid inner-grid--2">
            {WEDDING_REVIEWS.map((review) => (
              <article key={review.author} className="review-card">
                <p className="review-card__text">&ldquo;{review.quote}&rdquo;</p>
                <div>
                  <p className="review-card__author">{review.author}</p>
                  <p className="review-card__role">{review.role}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="inner-section inner-section--alt">
        <div className="container">
          <div className="showcase-panel">
            <div className="showcase-panel__media">
              <img
                src="/images/live/hero-couple-Dmz6NWiw.jpg"
                alt="Couple celebrating their wedding"
                loading="lazy"
              />
            </div>
            <div>
              <span className="section-badge">Why</span>
              <h2 className="showcase-panel__title" style={{ marginTop: 16 }}>
                Benefits of Using Wedding Websites
              </h2>
              <p className="showcase-panel__text">
                Wedding platforms simplify your planning journey and connect you
                with verified services.
              </p>
              <ul className="check-list">
                {WEDDING_WEBSITE_BENEFITS.map((benefit) => (
                  <li key={benefit}>
                    <span className="check-list__mark">✓</span>
                    <span>{benefit}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <CtaBanner
        badge="Connect"
        title="Start Your Dream Wedding Journey Today"
        subtitle="Whether you're exploring platforms or need personalised wedding assistance, we're here to help every step of the way."
        primaryCta={{ label: 'Get in Touch', href: '/contact' }}
        secondaryCta={{ label: 'Explore Platforms', href: '#wedding-sites' }}
      />
    </Layout>
  )
}
