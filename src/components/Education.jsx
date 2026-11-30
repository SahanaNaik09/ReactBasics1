import { GraduationCap, MapPin, Calendar } from 'lucide-react';
import './Education.css';

export default function Education() {
  return (
    <section id="education" className="education">
      <div className="container">
        <p className="section-label">Academic Background</p>
        <h2 className="section-title">
          My <span className="gradient-text">Education</span>
        </h2>

        <div className="education__timeline">
          <div className="education__card" id="edu-be-cse">
            {/* Icon */}
            <div className="education__icon-wrap">
              <GraduationCap size={26} />
            </div>

            {/* Line */}
            <div className="education__line" aria-hidden="true"></div>

            {/* Content */}
            <div className="education__content">
              <div className="education__header">
                <div>
                  <h3 className="education__degree">
                    Bachelor of Engineering
                  </h3>
                  <p className="education__branch">Computer Science & Engineering</p>
                </div>
                <span className="education__badge">B.E.</span>
              </div>

              <div className="education__meta">
                <span className="education__meta-item">
                  <GraduationCap size={14} />
                  Yenepoya Institute of Technology
                </span>
                <span className="education__meta-item">
                  <MapPin size={14} />
                  Karnataka, India
                </span>
                <span className="education__meta-item">
                  <Calendar size={14} />
                  Completed 2025
                </span>
              </div>

              <p className="education__desc">
                Studied core computer science subjects including Data Structures, Algorithms,
                Database Management Systems, Operating Systems, and Software Engineering.
                Developed strong foundations in programming languages and object-oriented design.
              </p>

              <div className="education__tags">
                {['Data Structures', 'Algorithms', 'DBMS', 'OOP', 'Software Engineering', 'Web Development'].map(t => (
                  <span key={t} className="education__tag">{t}</span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
