import { Mail, Code2, Heart } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './SocialIcons';
import './Footer.css';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container footer__inner">
        <div className="footer__brand">
          <div className="footer__logo">
            <Code2 size={18} />
            <span>Sahana Naik</span>
          </div>
          <p className="footer__tagline">
            Aspiring Java Full Stack Developer · Karnataka, India
          </p>
        </div>

        <div className="footer__links">
          {[
            ['About', '#about'],
            ['Skills', '#skills'],
            ['Projects', '#projects'],
            ['Contact', '#contact'],
          ].map(([label, href]) => (
            <a
              key={href}
              href={href}
              className="footer__link"
              onClick={e => {
                e.preventDefault();
                document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });
              }}
            >
              {label}
            </a>
          ))}
        </div>

        <div className="footer__socials">
          <a href="https://github.com/SahanaNaik09" target="_blank" rel="noopener noreferrer" className="footer__social" aria-label="GitHub" id="footer-github">
          <GithubIcon size={18} />
          </a>
          <a href="https://www.linkedin.com/in/sahana-naik07/" target="_blank" rel="noopener noreferrer" className="footer__social" aria-label="LinkedIn" id="footer-linkedin">
          <LinkedinIcon size={18} />
          </a>
          <a href="mailto:sahanank0609@gmail.com" className="footer__social" aria-label="Email" id="footer-email">
            <Mail size={18} />
          </a>
        </div>
      </div>

      <div className="footer__bottom">
        <p>
          © {year} Sahana Naik · Built with{' '}
          <Heart size={13} className="footer__heart" />
          {' '}React.js
        </p>
      </div>
    </footer>
  );
}
