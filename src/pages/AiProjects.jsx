import { Link } from 'react-router-dom'
import { PlaceholderImage } from '../components/PlaceholderImage'
import { AI_PROJECTS } from '../data/projectsData'

export function AiProjects() {
  return (
    <section className="ai-projects-page">
      <title>AI & ML Projects - Sklassics</title>
      <meta name="description" content="Explore AI & ML projects including chatbots, face recognition, voice assistants, and deep learning demos." />
      <div className="container">
        <div className="page-header">
          <h2>AI & ML Projects</h2>
          <p>Explore our artificial intelligence and machine learning solutions</p>
        </div>

        <div className="projects-grid">
          {AI_PROJECTS.map((project) => (
            <article className="project-card" key={project.id}>
              <div className="project-card__media">
                <PlaceholderImage
                  icon={project.icon}
                  label={project.label || project.title}
                  theme={project.theme}
                  image={project.image}
                />
              </div>
              <div className="project-card__body">
                <h3 className="project-card__title">{project.title}</h3>
                <p className="project-card__description">
                  {project.description}
                </p>
                <div className="project-card__tags">
                  <span>{project.badge}</span>
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="view-all">
          <Link to="/" className="btn-premium">
            View All Projects
            <Icon name="arrow-right" size={18} />
          </Link>
        </div>
      </div>
    </section>
  )
}