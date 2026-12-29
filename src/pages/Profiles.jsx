import { useMemo, useState } from 'react'
import { Layout } from '../components/Layout'
import { PageHero } from '../components/PageHero'
import { FilterBar } from '../components/FilterBar'
import { CtaBanner } from '../components/CtaBanner'
import { Icon } from '../components/Icons'
import { PROFILE_CATEGORIES, PROFILE_DESIGNS } from '../data/pagesData'

export function Profiles() {
  const [category, setCategory] = useState('All')
  const [search, setSearch] = useState('')

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase()
    return PROFILE_DESIGNS.filter((item) => {
      const matchCat = category === 'All' || item.category === category
      const matchQ =
        !q ||
        item.title.toLowerCase().includes(q) ||
        item.desc.toLowerCase().includes(q)
      return matchCat && matchQ
    })
  }, [category, search])

  return (
    <Layout>
      <PageHero
        breadcrumb="Profile & Portfolio"
        badge="Portfolio Designs"
        titleStart="Stunning Portfolios For Every"
        titleAccent="Developer"
        subtitle="Developer portfolios, designer showcases, photographer galleries, freelancer resumes — explore beautifully crafted profile website designs."
        pills={['Pixel Perfect', 'Responsive', 'Customizable']}
        primaryCta={{ label: 'Browse Designs', href: '#samples' }}
        secondaryCta={{ label: 'Request Custom', href: '/contact' }}
        previews={[
          {
            image: '/images/live/p1-devportfolio--R-BQQoK.jpg',
            label: 'Developer',
          },
          {
            image: '/images/live/p2-designerfolio-BGSmbJhj.jpg',
            label: 'Designer',
          },
          {
            image: '/images/live/p3-photofolio-CTwEzoUO.jpg',
            label: 'Photographer',
          },
          {
            image: '/images/live/p4-freelancer-DCUzQ_dv.jpg',
            label: 'Freelancer',
          },
        ]}
        previewFootnote="50+ Portfolio Designs"
      />

      <section id="samples" className="inner-section inner-section--alt">
        <div className="container">
          <div className="inner-header">
            <span className="section-badge">Samples</span>
            <h2 className="inner-title">Profile Design Samples</h2>
            <p className="inner-subtitle">
              Click any card to explore the design. These are sample showcases you
              can customize.
            </p>
          </div>

          <FilterBar
            categories={PROFILE_CATEGORIES}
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
                      {item.category.toLowerCase()}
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
        title="Want a Custom Profile Website?"
        subtitle="Let us build a stunning portfolio or profile website tailored to your personal brand."
        primaryCta={{ label: 'Get Started', href: '/contact' }}
      />
    </Layout>
  )
}
