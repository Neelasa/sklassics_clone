import { Link } from 'react-router-dom'
import { PlaceholderImage } from '../components/PlaceholderImage'
import { WORKS } from '../data/projectsData'

export function Works() {
  return (
    <section className="works-page">
      <title>Our Works - Sklassics</title>
      <meta name="description" content="Real-world projects and applications including hostel booking, e-commerce, and full-stack solutions." />
      <div className="container">
        <div className="page-header">
          <h2>Our Works</h2>
          <p>Real-world projects & applications we've built and delivered</p>
        </div>

        <div className="works-grid">
          {WORKS.map((work) => (
            <article className="work-card" key={work.id}>
              <div className="work-card__media">
                <PlaceholderImage
                  icon={work.icon}
                  label={work.label || work.title}
                  theme={work.theme}
                  image={work.image}
                />
              </div>
              <div className="work-card__body">
                <h3 className="work-card__title">{work.title}</h3>
                <p className="work-card__description">
                  {work.description}
                </p>
                <div className="work-card__tags">
                  <span>{work.badge}</span>
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="view-all">
          <Link to="/" className="btn-premium">
            View All Works
            <Icon name="arrow-right" size={18} />
          </Link>
        </div>
      </div>
    </section>
  )
}