import { Briefcase, MapPin, Calendar, CheckCircle2 } from 'lucide-react';
import './Experience.css';

const responsibilities = [
  'Learning Java Full Stack Development including both frontend and backend technologies.',
  'Practicing Java programming, object-oriented principles, and clean code practices.',
  'Building frontend interfaces using React.js and understanding component-based architecture.',
  'Working with Spring Boot for backend development and REST API design.',
  'Working with modern development tools and version control using Git and GitHub.',
];

export default function Experience() {
  return (
    <section id="experience" className="experience">
      <div className="blob experience__blob" aria-hidden="true"></div>
      <div className="container">
        <p className="section-label">Work Experience</p>
        <h2 className="section-title">
          Internship <span className="gradient-text">Experience</span>
        </h2>

        <div className="experience__timeline">
          <div className="experience__card" id="exp-kodnest">
            {/* Left icon */}
            <div className="experience__icon-wrap">
              <Briefcase size={24} />
            </div>

            {/* Content */}
            <div className="experience__content">
              <div className="experience__header">
                <div>
                  <h3 className="experience__role">Java Full Stack Developer Intern</h3>
                  <p className="experience__company">KodNest</p>
                </div>
                <span className="experience__status">Currently Active</span>
              </div>

              <div className="experience__meta">
                <span className="experience__meta-item">
                  <MapPin size={14} />
                  Remote / Bangalore, India
                </span>
                <span className="experience__meta-item">
                  <Calendar size={14} />
                  February 2026 – Present
                </span>
              </div>

              <ul className="experience__list">
                {responsibilities.map((item, i) => (
                  <li key={i} className="experience__list-item">
                    <CheckCircle2 size={16} className="experience__check" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="experience__tags">
                {['Java', 'Spring Boot', 'React.js', 'REST API', 'MySQL', 'Git', 'OOP'].map(t => (
                  <span key={t} className="experience__tag">{t}</span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
