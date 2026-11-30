import { useState } from 'react';
import { Mail, Send, AlertCircle, CheckCircle2 } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './SocialIcons';
import './Contact.css';

const contactInfo = [
  {
    id: 'contact-email',
    icon: <Mail size={22} />,
    label: 'Email',
    value: 'sahanank0609@gmail.com',
    href: 'mailto:sahanank0609@gmail.com',
  },
  {
    id: 'contact-linkedin',
    icon: <LinkedinIcon size={22} />,
    label: 'LinkedIn',
    value: 'https://www.linkedin.com/in/sahana-naik07/',
    href: ' https://www.linkedin.com/in/sahana-naik07/',
  },
  {
    id: 'contact-github',
    icon: <GithubIcon size={22} />,
    label: 'GitHub',
    value: 'github.com/SahanaNaik09',
    href: 'https://github.com/SahanaNaik09',
  },
];

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [status, setStatus] = useState(null); // null | 'success' | 'error'
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});

  const validate = () => {
    const errs = {};
    if (!form.name.trim()) errs.name = 'Name is required.';
    if (!form.email.trim()) errs.email = 'Email is required.';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) errs.email = 'Enter a valid email.';
    if (!form.subject.trim()) errs.subject = 'Subject is required.';
    if (!form.message.trim()) errs.message = 'Message is required.';
    return errs;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors(prev => ({ ...prev, [name]: '' }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      return;
    }
    setLoading(true);
    // Simulate form submission (no backend connected)
    await new Promise(res => setTimeout(res, 1200));
    setLoading(false);
    setStatus('success');
    setForm({ name: '', email: '', subject: '', message: '' });
    setTimeout(() => setStatus(null), 5000);
  };

  return (
    <section id="contact" className="contact">
      <div className="blob contact__blob" aria-hidden="true"></div>
      <div className="container">
        <div className="contact__header">
          <p className="section-label">Get In Touch</p>
          <h2 className="section-title">Let's <span className="gradient-text">Connect</span></h2>
          <p className="section-subtitle">
            I'm open to fresher opportunities, internships, and collaborations.
            Feel free to connect with me — I'd love to hear from you!
          </p>
        </div>

        <div className="contact__inner">
          {/* Contact Info */}
          <div className="contact__info">
            <h3 className="contact__info-heading">Reach Me Directly</h3>
            {contactInfo.map(item => (
              <a
                key={item.id}
                href={item.href}
                target={item.href.startsWith('http') ? '_blank' : undefined}
                rel="noopener noreferrer"
                className="contact__info-card"
                id={item.id}
                aria-label={item.label}
              >
                <span className="contact__info-icon">{item.icon}</span>
                <div>
                  <p className="contact__info-label">{item.label}</p>
                  <p className="contact__info-value">{item.value}</p>
                  {item.note && (
                    <p className="contact__info-note">⚠ {item.note}</p>
                  )}
                </div>
              </a>
            ))}

            <div className="contact__availability">
              <span className="contact__avail-dot"></span>
              <span>Available for opportunities • Karnataka, India</span>
            </div>
          </div>

          {/* Contact Form */}
          <div className="contact__form-wrap">
            <h3 className="contact__form-heading">Send Me a Message</h3>

            <div className="contact__backend-note" role="note">
              <AlertCircle size={16} />
              <span>
                This form is UI-only. To receive emails, integrate a backend service like{' '}
                <strong>EmailJS</strong>, <strong>Formspree</strong>, or a custom API endpoint.
              </span>
            </div>

            {status === 'success' && (
              <div className="contact__success">
                <CheckCircle2 size={18} />
                Message sent successfully! (Demo mode — no email was delivered.)
              </div>
            )}

            <form
              onSubmit={handleSubmit}
              noValidate
              className="contact__form"
              id="contact-form"
            >
              <div className="contact__row">
                <div className="contact__field">
                  <label htmlFor="contact-name" className="contact__label">Full Name</label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    placeholder="Your full name"
                    value={form.name}
                    onChange={handleChange}
                    className={`contact__input ${errors.name ? 'contact__input--error' : ''}`}
                    aria-describedby={errors.name ? 'name-error' : undefined}
                  />
                  {errors.name && <span className="contact__error" id="name-error">{errors.name}</span>}
                </div>

                <div className="contact__field">
                  <label htmlFor="contact-email" className="contact__label">Email Address</label>
                  <input
                    id="contact-email-input"
                    name="email"
                    type="email"
                    placeholder="your@email.com"
                    value={form.email}
                    onChange={handleChange}
                    className={`contact__input ${errors.email ? 'contact__input--error' : ''}`}
                    aria-describedby={errors.email ? 'email-error' : undefined}
                  />
                  {errors.email && <span className="contact__error" id="email-error">{errors.email}</span>}
                </div>
              </div>

              <div className="contact__field">
                <label htmlFor="contact-subject" className="contact__label">Subject</label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  placeholder="e.g. Job Opportunity / Collaboration"
                  value={form.subject}
                  onChange={handleChange}
                  className={`contact__input ${errors.subject ? 'contact__input--error' : ''}`}
                  aria-describedby={errors.subject ? 'subject-error' : undefined}
                />
                {errors.subject && <span className="contact__error" id="subject-error">{errors.subject}</span>}
              </div>

              <div className="contact__field">
                <label htmlFor="contact-message" className="contact__label">Message</label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  placeholder="Tell me about the opportunity or project..."
                  value={form.message}
                  onChange={handleChange}
                  className={`contact__input contact__textarea ${errors.message ? 'contact__input--error' : ''}`}
                  aria-describedby={errors.message ? 'message-error' : undefined}
                />
                {errors.message && <span className="contact__error" id="message-error">{errors.message}</span>}
              </div>

              <button
                type="submit"
                className={`btn btn-primary contact__submit ${loading ? 'contact__submit--loading' : ''}`}
                disabled={loading}
                id="contact-submit-btn"
              >
                {loading ? (
                  <>
                    <span className="contact__spinner"></span>
                    Sending...
                  </>
                ) : (
                  <>
                    <Send size={16} />
                    Send Message
                  </>
                )}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
