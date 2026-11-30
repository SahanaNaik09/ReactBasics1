import { useEffect, useRef } from 'react';
import './Skills.css';

const skillCategories = [
  {
    id: 'languages',
    title: 'Programming Languages',
    color: '#7c3aed',
    skills: ['Java', 'JavaScript', 'Python (Basics)'],
  },
  {
    id: 'frontend',
    title: 'Frontend Development',
    color: '#3b82f6',
    skills: ['HTML5', 'CSS3', 'React.js'],
  },
  {
    id: 'backend',
    title: 'Backend Development',
    color: '#22d3ee',
    skills: ['Core Java', 'Spring Boot', 'Hibernate', 'Spring Data JPA', 'Spring Security', 'JDBC', 'RESTful APIs'],
  },
  {
    id: 'tools',
    title: 'Tools & Technologies',
    color: '#f59e0b',
    skills: ['MySQL', 'Maven', 'Eclipse IDE', 'VS Code', 'Git', 'GitHub'],
  },
  {
    id: 'concepts',
    title: 'Core Concepts',
    color: '#10b981',
    skills: ['OOP Concepts', 'Exception Handling', 'Arrays & Strings', 'Collections Framework (Basics)'],
  },
];

export default function Skills() {
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('skills__card--visible');
          }
        });
      },
      { threshold: 0.1 }
    );

    const cards = ref.current?.querySelectorAll('.skills__card');
    cards?.forEach(card => observer.observe(card));
    return () => observer.disconnect();
  }, []);

  return (
    <section id="skills" className="skills">
      <div className="container" ref={ref}>
        <div className="skills__header">
          <p className="section-label">What I Know</p>
          <h2 className="section-title">Technical <span className="gradient-text">Skills</span></h2>
          <p className="section-subtitle">
            A curated collection of technologies and tools I've worked with during my
            learning journey and projects.
          </p>
        </div>

        <div className="skills__grid">
          {skillCategories.map((cat, ci) => (
            <div
              key={cat.id}
              className="skills__card"
              style={{ '--cat-color': cat.color, '--delay': `${ci * 0.1}s` }}
            >
              <div className="skills__card-header">
                <div className="skills__card-dot" style={{ background: cat.color }}></div>
                <h3 className="skills__card-title">{cat.title}</h3>
              </div>
              <div className="skills__chips">
                {cat.skills.map((skill, si) => (
                  <span
                    key={skill}
                    className="skills__chip"
                    style={{ '--skill-delay': `${(ci * 0.1) + (si * 0.05)}s` }}
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
