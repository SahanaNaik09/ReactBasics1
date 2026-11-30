import { ExternalLink, ShoppingCart, Film } from 'lucide-react';
import { GithubIcon } from './SocialIcons';
import './Projects.css';

const projects = [
  {
    id: 'sales-savvy',
    icon: <ShoppingCart size={22} />,
    title: 'Sales Savvy',
    subtitle: 'E-Commerce Web Application',
    description:
      'Developed a full-featured e-commerce application for browsing products and managing shopping activities. Built responsive frontend interfaces using React.js, implemented backend functionality using Spring Boot and REST APIs, and integrated MySQL for database management.',
    tech: ['React.js', 'Spring Boot', 'Spring Security', 'Spring Data JPA', 'MySQL', 'Razorpay', 'Docker', 'REST API'],
    github: 'https://github.com/SahanaNaik09',
    demo: null, // Add live demo URL here
    color: '#7c3aed',
    featured: true,
  },
  {
    id: 'movie-explorer',
    icon: <Film size={22} />,
    title: 'Movie Explorer',
    subtitle: 'Movie Search Web Application',
    description:
      'Created an interactive movie search application integrating the OMDb API to retrieve detailed movie information. Designed a fully responsive and clean interface for exploring movies with real-time search functionality.',
    tech: ['React.js', 'JavaScript', 'HTML5', 'CSS3', 'OMDb API'],
    github: 'https://github.com/SahanaNaik09',
    demo: null,
    color: '#3b82f6',
    featured: false,
  },
];

export default function Projects() {
  return (
    <section id="projects" className="projects">
      <div className="blob projects__blob" aria-hidden="true"></div>
      <div className="container">
        <div className="projects__header">
          <p className="section-label">What I've Built</p>
          <h2 className="section-title">My <span className="gradient-text">Projects</span></h2>
          <p className="section-subtitle">
            A selection of projects I've built to sharpen my full stack development skills.
          </p>
        </div>

        <div className="projects__grid">
          {projects.map((project) => (
            <article key={project.id} className="project-card" id={`project-${project.id}`}>
              {/* Top bar */}
              <div className="project-card__bar" style={{ background: project.color }}></div>

              {/* Header */}
              <div className="project-card__header">
                <div className="project-card__icon" style={{ '--p-color': project.color }}>
                  {project.icon}
                </div>
                {project.featured && (
                  <span className="project-card__badge">Featured</span>
                )}
              </div>

              {/* Content */}
              <h3 className="project-card__title">{project.title}</h3>
              <p className="project-card__subtitle">{project.subtitle}</p>
              <p className="project-card__desc">{project.description}</p>

              {/* Tech Stack */}
              <div className="project-card__tech">
                {project.tech.map(t => (
                  <span key={t} className="project-card__chip">{t}</span>
                ))}
              </div>

              {/* Links */}
              <div className="project-card__links">
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="project-card__link project-card__link--github"
                  id={`${project.id}-github-btn`}
                  aria-label={`${project.title} GitHub repository`}
                >
                  <GithubIcon size={16} />
                  GitHub
                </a>
                {project.demo ? (
                  <a
                    href={project.demo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="project-card__link project-card__link--demo"
                    id={`${project.id}-demo-btn`}
                    aria-label={`${project.title} live demo`}
                  >
                    <ExternalLink size={16} />
                    Live Demo
                  </a>
                ) : (
                  <span
                    className="project-card__link project-card__link--demo project-card__link--disabled"
                    title="Live demo coming soon"
                  >
                    <ExternalLink size={16} />
                    Coming Soon
                  </span>
                )}
              </div>
            </article>
          ))}
        </div>

        <p className="projects__note">
          🔗 GitHub repository links point to the main profile. Individual project repos will be linked as they are made public.
        </p>
      </div>
    </section>
  );
}
