import { User, Coffee, Target, Zap } from 'lucide-react';
import './About.css';

const highlights = [
  { icon: <User size={20} />, label: 'B.E. Computer Science', sub: 'Yenepoya Institute of Technology' },
  { icon: <Coffee size={20} />, label: 'Java Full Stack Intern', sub: 'KodNest – Feb 2026 to Present' },
  { icon: <Target size={20} />, label: 'Open to Opportunities', sub: 'Fresher | Full-Time / Internship' },
  { icon: <Zap size={20} />, label: 'Based in Karnataka', sub: 'India' },
];

export default function About() {
  return (
    <section id="about" className="about">
      <div className="blob about__blob" aria-hidden="true"></div>
      <div className="container">
        <div className="about__inner">
          {/* Text */}
          <div className="about__text">
            <p className="section-label">Get to Know Me</p>
            <h2 className="section-title">About <span className="gradient-text">Me</span></h2>
            <p className="about__para">
              I'm a Computer Science Engineering graduate aspiring to build my career as a
              <strong> Java Full Stack Developer</strong>. I have knowledge of Java, Spring Boot,
              React.js, JavaScript, MySQL, and web development fundamentals.
            </p>
            <p className="about__para">
              I enjoy learning new technologies and developing practical applications. I'm currently
              improving my development skills through hands-on projects and internship experience,
              and I'm looking for opportunities to begin my professional journey.
            </p>
            <p className="about__para">
              When I'm not coding, I'm exploring new frameworks, working on personal projects,
              or deepening my understanding of software engineering principles like OOP, clean
              architecture, and RESTful API design.
            </p>

            <div className="about__tags">
              {['Java', 'Spring Boot', 'React.js', 'MySQL', 'REST APIs', 'OOP'].map(tag => (
                <span key={tag} className="about__tag">{tag}</span>
              ))}
            </div>
          </div>

          {/* Highlights */}
          <div className="about__highlights">
            {highlights.map((h, i) => (
              <div key={i} className="about__card" style={{ '--delay': `${i * 0.1}s` }}>
                <span className="about__card-icon">{h.icon}</span>
                <div>
                  <p className="about__card-label">{h.label}</p>
                  <p className="about__card-sub">{h.sub}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
