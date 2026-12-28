import { Link } from 'react-router-dom'

export function About() {
  return (
    <section className="about-page">
      <title>About Us - Sklassics</title>
      <meta name="description" content="Learn about our story, mission, and team based in Hyderabad, India." />
      <div className="container">
        <div className="page-header">
          <h2>About Us</h2>
          <p>Learn about our story, mission, and team</p>
        </div>

        <div className="about-content">
          <div className="about-text">
            <h3>Our Story</h3>
            <p>
              Sklassics was founded with a mission to deliver premium, pixel-perfect web designs tailored to every industry and audience. We believe every project should be uniquely crafted — no templates, no shortcuts.
            </p>
            <p>
              Based in Hyderabad, India, we've been creating stunning digital experiences since 2020. Our team of designers and developers combines creativity with technical expertise to build websites that not only look beautiful but also perform exceptionally well.
            </p>
            <p>
              From AI-powered applications to wedding platforms, from e-commerce stores to corporate websites — we've helped clients across diverse industries establish a strong online presence.
            </p>
          </div>

          <div className="about-stats">
            <div className="stat-card">
              <span className="stat-card__icon">
                <Icon name="zap" size={32} />
              </span>
              <span className="stat-card__value">50+</span>
              <span className="stat-card__label">Projects Delivered</span>
            </div>
            <div className="stat-card">
              <span className="stat-card__icon">
                <Icon name="brain" size={32} />
              </span>
              <span className="stat-card__value">30+</span>
              <span className="stat-card__label">AI Solutions</span>
            </div>
            <div className="stat-card">
              <span className="stat-card__icon">
                <Icon name="users" size={32} />
              </span>
              <span className="stat-card__value">100+</span>
              <span className="stat-card__label">Happy Clients</span>
            </div>
            <div className="stat-card">
              <span className="stat-card__icon">
                <Icon name="award" size={32} />
              </span>
              <span className="stat-card__value">5+</span>
              <span className="stat-card__label">Years Experience</span>
            </div>
          </div>
        </div>

        <div className="about-mission">
          <h3>Our Mission</h3>
          <blockquote>
            To create unforgettable digital experiences that blend art and technology,
            helping businesses and individuals bring their visions to life online.
          </blockquote>
        </div>

        <div className="about-footer">
          <Link to="/contact" className="btn-premium">
            Let's Start a Project
          </Link>
        </div>
      </div>
    </section>
  )
}