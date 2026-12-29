import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { Layout } from '../components/Layout'
import { PageHero } from '../components/PageHero'
import { FilterBar } from '../components/FilterBar'
import { CtaBanner } from '../components/CtaBanner'
import { Icon } from '../components/Icons'
import {
  AI_ADVANCED,
  AI_CATEGORIES,
  AI_DOMAINS,
  AI_FUTURE,
  AI_IMPACT,
  AI_INDUSTRIES,
  AI_PROJECTS,
  AI_TECH,
} from '../data/pagesData'

function ProjectCard({ project }) {
  return (
    <article className="info-card">
      <div className="info-card__media">
        <img src={project.image} alt={project.title} loading="lazy" decoding="async" />
        <span className="info-card__media-badge">{project.category}</span>
      </div>
      <h3 className="info-card__title">{project.title}</h3>
      <p className="info-card__desc">{project.desc}</p>
      <div className="info-card__tags">
        {project.tags.map((tag) => (
          <span key={tag} className="tag-pill">
            {tag}
          </span>
        ))}
      </div>
      <Link to={project.href || '/contact'} className="info-card__link">
        Request Details
        <Icon name="arrow-right" size={15} />
      </Link>
    </article>
  )
}

export function AiProjects() {
  const [category, setCategory] = useState('All')
  const [search, setSearch] = useState('')

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase()
    return AI_PROJECTS.filter((p) => {
      const matchCat = category === 'All' || p.category === category
      const matchQ =
        !q ||
        p.title.toLowerCase().includes(q) ||
        p.desc.toLowerCase().includes(q) ||
        p.tags.some((t) => t.toLowerCase().includes(q))
      return matchCat && matchQ
    })
  }, [category, search])

  return (
    <Layout>
      <PageHero
        breadcrumb="AI Projects"
        badge="AI & Data Science"
        titleStart="AI & Data Science"
        titleAccent="Projects"
        subtitle="Transforming ideas into intelligent solutions — from predictive analytics to autonomous agents."
        quote="Real-world AI solutions for modern businesses"
        primaryCta={{ label: 'Start Your AI Project', href: '/contact' }}
        secondaryCta={{ label: 'View All Works', href: '/works' }}
        stats={[
          { value: '50+', label: 'AI Projects' },
          { value: '30+', label: 'Models Deployed' },
          { value: '40+', label: 'Clients Served' },
        ]}
        previews={[
          {
            image: '/images/live/ai-deeplearning-C1EYlJVY.jpg',
            label: 'Deep Learning',
            meta: 'Neural networks & AI',
          },
          {
            image: '/images/live/ai-genai-BoBqVKlE.jpg',
            label: 'Generative AI',
            meta: 'LLM-powered tools',
          },
          {
            image: '/images/live/ai-vision-Bj9ruhyX.jpg',
            label: 'Computer Vision',
            meta: 'Image analysis',
          },
          {
            image: '/images/live/ai-agentic-CO0w7QIJ.jpg',
            label: 'Agentic AI',
            meta: 'Autonomous agents',
          },
        ]}
      />

      <section className="inner-section inner-section--alt">
        <div className="container">
          <div className="inner-header">
            <span className="section-badge">Innovation Lab</span>
            <h2 className="inner-title">Our AI Innovation Lab</h2>
          </div>
          <div className="inner-prose">
            <p>
              SKLASSICS TECHNOLOGIES builds intelligent AI systems that drive real
              business value — from Machine Learning and Deep Learning to NLP,
              Computer Vision, Generative AI, and Agentic AI. We combine
              cutting-edge research with practical engineering to deliver
              production-ready AI solutions.
            </p>
            <p>
              Our team works across the full AI spectrum — from data pipelines and
              model training to deployment and monitoring.
            </p>
          </div>
        </div>
      </section>

      <section className="inner-section">
        <div className="container">
          <div className="inner-header">
            <span className="section-badge">Expertise</span>
            <h2 className="inner-title">AI Domains</h2>
            <p className="inner-subtitle">
              Deep expertise across the most impactful areas of artificial
              intelligence.
            </p>
          </div>
          <div className="inner-grid inner-grid--4">
            {AI_DOMAINS.map((domain) => (
              <article key={domain.title} className="info-card">
                <span className="info-card__icon">
                  <Icon name={domain.icon} size={22} />
                </span>
                <h3 className="info-card__title">{domain.title}</h3>
                <p className="info-card__desc">{domain.desc}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="inner-section inner-section--alt">
        <div className="container">
          <div className="inner-header">
            <span className="section-badge">Portfolio</span>
            <h2 className="inner-title">Featured AI Projects</h2>
            <p className="inner-subtitle">
              Explore our growing portfolio of AI and Data Science solutions.
            </p>
          </div>

          <FilterBar
            categories={AI_CATEGORIES}
            activeCategory={category}
            onSelectCategory={setCategory}
            searchValue={search}
            onSearchChange={setSearch}
            searchPlaceholder="Search projects..."
          />

          {filtered.length === 0 ? (
            <p className="empty-state">No AI projects matched your filter.</p>
          ) : (
            <div className="inner-grid">
              {filtered.map((project) => (
                <ProjectCard key={project.title} project={project} />
              ))}
            </div>
          )}
        </div>
      </section>

      <section className="inner-section">
        <div className="container">
          <div className="inner-header">
            <span className="section-badge">Trending</span>
            <h2 className="inner-title">Advanced AI Solutions</h2>
            <p className="inner-subtitle">
              Cutting-edge AI projects trending in the market — from AR face
              filters to autonomous agents.
            </p>
          </div>
          <div className="inner-grid">
            {AI_ADVANCED.map((item) => (
              <ProjectCard key={item.title} project={item} />
            ))}
          </div>
        </div>
      </section>

      <section className="inner-section inner-section--alt">
        <div className="container">
          <div className="inner-header">
            <span className="section-badge">Industries</span>
            <h2 className="inner-title">Industries We Serve</h2>
            <p className="inner-subtitle">
              AI solutions tailored for diverse industry verticals.
            </p>
          </div>
          <div className="inner-grid inner-grid--3">
            {AI_INDUSTRIES.map((industry) => (
              <article key={industry.title} className="info-card">
                <span className="info-card__icon">
                  <Icon name={industry.icon} size={22} />
                </span>
                <h3 className="info-card__title">{industry.title}</h3>
                <p className="info-card__desc">{industry.desc}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="inner-section">
        <div className="container">
          <div className="inner-header">
            <span className="section-badge">Impact</span>
            <h2 className="inner-title">Business Impact</h2>
            <p className="inner-subtitle">
              How AI transforms operations and drives growth.
            </p>
          </div>
          <div className="inner-grid inner-grid--4">
            {AI_IMPACT.map((item) => (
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
            <span className="section-badge">Tech</span>
            <h2 className="inner-title">Technology Stack</h2>
            <p className="inner-subtitle">
              Industry-leading tools and frameworks powering our AI solutions.
            </p>
          </div>
          <div className="chip-list">
            {AI_TECH.map((tech) => (
              <span key={tech} className="chip-item">
                {tech}
              </span>
            ))}
          </div>
        </div>
      </section>

      <section className="inner-section">
        <div className="container">
          <div className="inner-header">
            <span className="section-badge">Future</span>
            <h2 className="inner-title">Future AI Innovations</h2>
            <p className="inner-subtitle">What&apos;s next on our AI roadmap.</p>
          </div>
          <div className="inner-grid inner-grid--4">
            {AI_FUTURE.map((item) => (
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

      <CtaBanner
        title="Build Your"
        titleAccent="AI Solution"
        subtitle="Ready to harness the power of AI? Let's build intelligent systems that transform your business."
        primaryCta={{ label: 'Get In Touch', href: '/contact' }}
        secondaryCta={{ label: 'Explore Our Work', href: '/works' }}
      />
    </Layout>
  )
}
