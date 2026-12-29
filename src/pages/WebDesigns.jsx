import { useMemo, useState } from 'react'
import { Layout } from '../components/Layout'
import { PageHero } from '../components/PageHero'
import { FilterBar } from '../components/FilterBar'
import { CtaBanner } from '../components/CtaBanner'
import { Icon } from '../components/Icons'
import { WEB_DESIGN_CATEGORIES, WEB_DESIGNS } from '../data/pagesData'

const getFilterCategory = (item) => item.filterCategory || item.category
const getTag = (item) => {
  if (item.title === 'Real Estate Website') return 'realestate'
  return getFilterCategory(item).toLowerCase()
}

export function WebDesigns() {
  const [category, setCategory] = useState('All')
  const [search, setSearch] = useState('')

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase()
    return WEB_DESIGNS.filter((d) => {
      const matchCat = category === 'All' || getFilterCategory(d) === category
      const matchQ =
        !q ||
        d.title.toLowerCase().includes(q) ||
        d.desc.toLowerCase().includes(q) ||
        d.category.toLowerCase().includes(q)
      return matchCat && matchQ
    })
  }, [category, search])

  return (
    <Layout>
      <PageHero
        breadcrumb="Web Designs"
        badge="Web Designs"
        titleStart="Professional Website Designs for"
        titleAccent="Every Industry"
        subtitle="From restaurants to SaaS, healthcare to travel — explore premium website designs crafted for businesses of all kinds."
        quote="Pixel-perfect designs that convert visitors into customers"
        primaryCta={{ label: 'Get Custom Design', href: '/contact' }}
        secondaryCta={{ label: 'View All Works', href: '/works' }}
        stats={[
          { value: '20+', label: 'Designs' },
          { value: '6+', label: 'Industries' },
          { value: '100%', label: 'Responsive' },
        ]}
        previews={[
          {
            image: '/images/live/d1-restaurant-CiWg0mTT.jpg',
            label: 'Restaurant',
            meta: 'Luxury dining website',
          },
          {
            image: '/images/live/d2-saas-B8E13R96.jpg',
            label: 'SaaS',
            meta: 'Modern SaaS platform',
          },
          {
            image: '/images/live/d3-healthcare-PJDipLCa.jpg',
            label: 'Healthcare',
            meta: 'Medical platform',
          },
          {
            image: '/images/live/d6-travel-CDyfylfb.jpg',
            label: 'Travel',
            meta: 'Booking platform',
          },
        ]}
      />

      <section className="inner-section inner-section--alt">
        <div className="container">
          <div className="inner-header">
            <span className="section-badge">Samples</span>
            <h2 className="inner-title">Website Design Samples</h2>
            <p className="inner-subtitle">
              Click any card to explore the design. These are sample showcases you
              can customize.
            </p>
          </div>

          <FilterBar
            categories={WEB_DESIGN_CATEGORIES}
            activeCategory={category}
            onSelectCategory={setCategory}
            searchValue={search}
            onSearchChange={setSearch}
            searchPlaceholder="Search designs..."
          />

          {filtered.length === 0 ? (
            <p className="empty-state">No designs found.</p>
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
                    <span className="info-card__media-badge">
                      {getTag(item)}
                    </span>
                    {item.badge && (
                      <span className="info-card__media-meta">{item.badge}</span>
                    )}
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

      <CtaBanner
        title="Need a Custom Business Website?"
        subtitle="Let us design and build a high-converting website tailored to your industry and audience."
        primaryCta={{ label: 'Get Started', href: '/contact' }}
      />
    </Layout>
  )
}
