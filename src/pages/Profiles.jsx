import { Link } from 'react-router-dom'
import { PlaceholderImage } from '../components/PlaceholderImage'
import { PROFILES } from '../data/projectsData'

export function Profiles() {
  return (
    <section className="profiles-page">
      <title>Profiles & Portfolios - Sklassics</title>
      <meta name="description" content="Stunning personal and professional profiles for developers, designers, and freelancers." />
      <div className="container">
        <div className="page-header">
          <h2>Profiles & Portfolios</h2>
          <p>Stunning personal and professional profiles across all disciplines</p>
        </div>

        <div className="profiles-grid">
          {PROFILES.map((profile) => (
            <article className="profile-card" key={profile.id}>
              <div className="profile-card__media">
                <PlaceholderImage
                  icon={profile.icon}
                  label={profile.label || profile.title}
                  theme={profile.theme}
                  image={profile.image}
                />
              </div>
              <div className="profile-card__body">
                <h3 className="profile-card__title">{profile.title}</h3>
                <p className="profile-card__description">
                  {profile.description}
                </p>
                <div className="profile-card__tags">
                  <span>{profile.badge}</span>
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="view-all">
          <Link to="/" className="btn-premium">
            View All Profiles
            <Icon name="arrow-right" size={18} />
          </Link>
        </div>
      </div>
    </section>
  )
}