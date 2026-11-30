import { Mail, ArrowDown, Download } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './SocialIcons';
import './Hero.css';

export default function Hero() {
  const handleScroll = (href) => {
    const target = document.querySelector(href);
    if (target) target.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="hero" className="hero">
      {/* Background decorations */}
      <div className="hero__bg-blob hero__bg-blob--1" aria-hidden="true"></div>
      <div className="hero__bg-blob hero__bg-blob--2" aria-hidden="true"></div>
      <div className="hero__grid" aria-hidden="true"></div>

      <div className="container hero__inner">
        {/* Text Content */}
        <div className="hero__content">
          <div className="hero__badge">
            <span className="hero__badge-dot"></span>
            Available for Opportunities
          </div>

          <p className="hero__greeting">Hi, I'm</p>
          <h1 className="hero__name">Sahana Naik</h1>

          <h2 className="hero__role">
            <span className="gradient-text">Java Full Stack</span>
            <br />Developer
          </h2>

          <p className="hero__description">
            I build responsive web applications and develop backend solutions using
            <strong> Java, Spring Boot, React</strong>, and <strong>MySQL</strong>.
            Passionate about learning, problem-solving, and building real-world applications.
          </p>

          <div className="hero__actions">
            <button
              className="btn btn-primary"
              onClick={() => handleScroll('#projects')}
              id="hero-view-projects-btn"
            >
              View My Projects
              <ArrowDown size={16} />
            </button>
            <a
              href="/resume.pdf"
              download="Sahana_Naik_Resume.pdf"
              className="btn btn-secondary"
              id="hero-download-resume-btn"
            >
              <Download size={16} />
              Download Resume
            </a>
          </div>

          {/* Social Links */}
          <div className="hero__socials">
            <a
              href="https://github.com/SahanaNaik09"
              target="_blank"
              rel="noopener noreferrer"
              className="hero__social-link"
              aria-label="GitHub Profile"
              id="hero-github-link"
            >
              <GithubIcon size={20} />
            </a>
            <a
              href="https://www.linkedin.com/in/sahana-naik07/"
              target="_blank"
              rel="noopener noreferrer"
              className="hero__social-link"
              aria-label="LinkedIn Profile"
              id="hero-linkedin-link"
            >
              <LinkedinIcon size={20} />
            </a>
            <a
              href="sahanank0609@gmail.com"
              className="hero__social-link"
              aria-label="Email"
              id="hero-email-link"
            >
              <Mail size={20} />
            </a>
          </div>
        </div>

        {/* Visual / Illustration */}
        <div className="hero__visual" aria-hidden="true">
          <div className="hero__avatar-wrap">
            <div className="hero__avatar-ring hero__avatar-ring--outer"></div>
            <div className="hero__avatar-ring hero__avatar-ring--inner"></div>
            <div className="hero__avatar">
              <svg viewBox="0 0 200 220" fill="none" xmlns="http://www.w3.org/2000/svg" className="hero__illustration">
                {/* Developer illustration */}
                <circle cx="100" cy="80" r="45" fill="url(#avatarGrad)" opacity="0.9"/>
                <circle cx="100" cy="70" r="30" fill="url(#skinGrad)"/>
                <ellipse cx="100" cy="68" rx="12" ry="14" fill="url(#skinGrad)"/>
                {/* Hair */}
                <path d="M70 60 Q100 35 130 60 Q128 45 100 38 Q72 45 70 60Z" fill="#1a0a3a"/>
                {/* Eyes */}
                <circle cx="92" cy="66" r="3" fill="#1a0a3a"/>
                <circle cx="108" cy="66" r="3" fill="#1a0a3a"/>
                <circle cx="93" cy="65" r="1" fill="white"/>
                <circle cx="109" cy="65" r="1" fill="white"/>
                {/* Smile */}
                <path d="M94 74 Q100 79 106 74" stroke="#c0a080" strokeWidth="1.5" strokeLinecap="round" fill="none"/>
                {/* Body / laptop */}
                <rect x="50" y="130" width="100" height="65" rx="6" fill="url(#bodyGrad)" opacity="0.95"/>
                <rect x="58" y="138" width="84" height="50" rx="4" fill="#0d0d1a"/>
                {/* Code lines on screen */}
                <rect x="65" y="148" width="40" height="3" rx="1.5" fill="#7c3aed" opacity="0.9"/>
                <rect x="65" y="155" width="55" height="3" rx="1.5" fill="#3b82f6" opacity="0.7"/>
                <rect x="65" y="162" width="30" height="3" rx="1.5" fill="#22d3ee" opacity="0.6"/>
                <rect x="65" y="169" width="48" height="3" rx="1.5" fill="#7c3aed" opacity="0.5"/>
                <rect x="65" y="176" width="35" height="3" rx="1.5" fill="#3b82f6" opacity="0.4"/>
                {/* Keyboard area */}
                <rect x="50" y="197" width="100" height="8" rx="3" fill="url(#bodyGrad)" opacity="0.5"/>
                {/* Floating badges */}
                <rect x="140" y="100" width="55" height="24" rx="6" fill="rgba(124,58,237,0.2)" stroke="rgba(124,58,237,0.5)" strokeWidth="1"/>
                <text x="167" y="116" fontSize="10" fill="#9d6ffa" textAnchor="middle" fontFamily="Fira Code, monospace">Java</text>

                <rect x="8" y="115" width="58" height="24" rx="6" fill="rgba(59,130,246,0.2)" stroke="rgba(59,130,246,0.5)" strokeWidth="1"/>
                <text x="37" y="131" fontSize="10" fill="#60a5fa" textAnchor="middle" fontFamily="Fira Code, monospace">React.js</text>

                <rect x="145" y="145" width="52" height="24" rx="6" fill="rgba(34,211,238,0.15)" stroke="rgba(34,211,238,0.4)" strokeWidth="1"/>
                <text x="171" y="161" fontSize="9" fill="#22d3ee" textAnchor="middle" fontFamily="Fira Code, monospace">Spring</text>

                <rect x="5" y="155" width="52" height="24" rx="6" fill="rgba(124,58,237,0.15)" stroke="rgba(124,58,237,0.4)" strokeWidth="1"/>
                <text x="31" y="171" fontSize="9" fill="#9d6ffa" textAnchor="middle" fontFamily="Fira Code, monospace">MySQL</text>

                <defs>
                  <linearGradient id="avatarGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#7c3aed" stopOpacity="0.3"/>
                    <stop offset="100%" stopColor="#3b82f6" stopOpacity="0.3"/>
                  </linearGradient>
                  <linearGradient id="skinGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#c8956c"/>
                    <stop offset="100%" stopColor="#b07045"/>
                  </linearGradient>
                  <linearGradient id="bodyGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#2a1a5e"/>
                    <stop offset="100%" stopColor="#1a2a5e"/>
                  </linearGradient>
                </defs>
              </svg>
            </div>
          </div>

          {/* Floating stats */}
          <div className="hero__stat hero__stat--left">
            <span className="hero__stat-num">5+</span>
            <span className="hero__stat-label">Technologies</span>
          </div>
          <div className="hero__stat hero__stat--right">
            <span className="hero__stat-num">2+</span>
            <span className="hero__stat-label">Projects Built</span>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <button
        className="hero__scroll"
        onClick={() => handleScroll('#about')}
        aria-label="Scroll to about section"
        id="hero-scroll-indicator"
      >
        <ArrowDown size={20} />
      </button>
    </section>
  );
}
