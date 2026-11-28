import { useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import './contact.css';
import Seo from '../../components/seo/seo';
import { breadcrumbJsonLd } from '../../lib/structured-data';
import { BUSINESS } from '../../config/site';

// TODO(Malusi): replace with your real form-submission endpoint before launch.
// Options that need no custom backend: Formspree (https://formspree.io),
// Web3Forms (https://web3forms.com), or a Cloudflare Pages Function/Worker
// that emails you via an SMTP provider like Resend or SendGrid. Whichever
// you pick, it should accept a POST of JSON (or FormData) and return a 2xx
// response on success. Until this is set, submissions fall back to a
// prefilled mailto: link instead of silently failing.
const CONTACT_FORM_ENDPOINT = 'https://formspree.io/f/YOUR_FORM_ID';
const CONTACT_FORM_IS_CONFIGURED = !CONTACT_FORM_ENDPOINT.includes('YOUR_FORM_ID');

type SubmitState = 'idle' | 'submitting' | 'success' | 'error';

const SUBJECT_OPTIONS = [
  'General Enquiry',
  'Order Status',
  'Product Question',
  'Returns & Exchanges',
  'Become a Reseller',
  'Other',
];

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: SUBJECT_OPTIONS[0],
    message: '',
  });
  const [status, setStatus] = useState<SubmitState>('idle');

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus('submitting');

    if (!CONTACT_FORM_IS_CONFIGURED) {
      // No real endpoint wired up yet — don't pretend to submit and then
      // fail. Open a prefilled email instead so the message still reaches
      // the business.
      const subject = encodeURIComponent(`[${formData.subject}] Website enquiry from ${formData.name || 'a customer'}`);
      const body = encodeURIComponent(
        `Name: ${formData.name}\nEmail: ${formData.email}\nPhone: ${formData.phone || '—'}\n\n${formData.message}`
      );
      window.location.href = `mailto:${BUSINESS.email}?subject=${subject}&body=${body}`;
      setStatus('success');
      setFormData({ name: '', email: '', phone: '', subject: SUBJECT_OPTIONS[0], message: '' });
      return;
    }

    try {
      const response = await fetch(CONTACT_FORM_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(formData),
      });

      if (!response.ok) throw new Error('Submission failed');

      setStatus('success');
      setFormData({ name: '', email: '', phone: '', subject: SUBJECT_OPTIONS[0], message: '' });
    } catch {
      setStatus('error');
    }
  };

  const whatsappHref = `https://wa.me/${BUSINESS.whatsappNumber}?text=${encodeURIComponent(
    `Hi Bloom! My name is ${formData.name || '___'}.\n\n${formData.message || 'I have a question about...'}`
  )}`;

  return (
    <>
      <Seo
        title="Contact Us"
        description="Get in touch with Bloom by Asanda — a handbag boutique based in Durban, South Africa. Send a query by email or reach us directly on WhatsApp."
        path="/contact"
        jsonLd={breadcrumbJsonLd([
          { name: 'Home', path: '/' },
          { name: 'Contact', path: '/contact' },
        ])}
      />

      <section className="contact-banner">
        <nav className="contact-banner__crumb" aria-label="Breadcrumb">
          <Link to="/">Home</Link> / <span aria-current="page">Contact</span>
        </nav>
        <h1 className="contact-banner__title">
          Get in <i>touch</i>
        </h1>
        <p className="contact-banner__subtitle">
          Questions about an order, a product, or becoming a reseller? Send us a message
          and we'll get back to you, or reach us directly on WhatsApp.
        </p>
      </section>

      <section className="contact-page">
        <div className="contact-page__grid">
          <aside className="contact-info">
            <h2 className="contact-info__title">Contact Details</h2>

            <div className="contact-info__item">
              <span className="contact-info__label">WhatsApp</span>
              <a
                href={`https://wa.me/${BUSINESS.whatsappNumber}`}
                target="_blank"
                rel="noopener noreferrer"
              >
                {BUSINESS.whatsappIntl}
              </a>
            </div>

            <div className="contact-info__item">
              <span className="contact-info__label">Email</span>
              <a href={`mailto:${BUSINESS.email}`}>{BUSINESS.email}</a>
            </div>

            <div className="contact-info__item">
              <span className="contact-info__label">Based In</span>
              <span>{BUSINESS.addressLocality}, {BUSINESS.addressRegion}, South Africa</span>
            </div>

            <div className="contact-info__item">
              <span className="contact-info__label">Delivery</span>
              <span>Nationwide across South Africa</span>
            </div>

            <div className="contact-info__item">
              <span className="contact-info__label">Reply Time</span>
              <span>Typically within a few hours</span>
            </div>

            <a
              href={`https://wa.me/${BUSINESS.whatsappNumber}`}
              target="_blank"
              rel="noopener noreferrer"
              className="contact-info__whatsapp-btn"
            >
              Chat on WhatsApp
            </a>
          </aside>

          <div className="contact-form-wrap">
            {status === 'success' ? (
              <div className="contact-form__success">
                <h2>{CONTACT_FORM_IS_CONFIGURED ? 'Message sent' : 'Almost done'}</h2>
                <p>
                  {CONTACT_FORM_IS_CONFIGURED
                    ? "Thanks for reaching out — we'll get back to you soon. If it's urgent, message us on WhatsApp instead."
                    : "We've opened an email draft with your message pre-filled — just hit send in your email app. If it didn't open, message us on WhatsApp instead."}
                </p>
                <button type="button" className="contact-form__btn-secondary" onClick={() => setStatus('idle')}>
                  Send another message
                </button>
              </div>
            ) : (
              <form className="contact-form" onSubmit={handleSubmit}>
                <h2 className="contact-form__title">Send a Query</h2>

                <div className="contact-form__row">
                  <div className="contact-form__field">
                    <label htmlFor="name">Full Name</label>
                    <input
                      id="name"
                      name="name"
                      type="text"
                      required
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="Your name"
                    />
                  </div>

                  <div className="contact-form__field">
                    <label htmlFor="email">Email Address</label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="you@example.com"
                    />
                  </div>
                </div>

                <div className="contact-form__row">
                  <div className="contact-form__field">
                    <label htmlFor="phone">Phone Number (optional)</label>
                    <input
                      id="phone"
                      name="phone"
                      type="tel"
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="071 234 5678"
                    />
                  </div>

                  <div className="contact-form__field">
                    <label htmlFor="subject">Subject</label>
                    <select id="subject" name="subject" value={formData.subject} onChange={handleChange}>
                      {SUBJECT_OPTIONS.map((option) => (
                        <option key={option} value={option}>
                          {option}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="contact-form__field">
                  <label htmlFor="message">Message</label>
                  <textarea
                    id="message"
                    name="message"
                    required
                    rows={6}
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Tell us how we can help..."
                  />
                </div>

                {status === 'error' && (
                  <p className="contact-form__error">
                    Something went wrong sending your message. Please try again, or message us
                    directly on WhatsApp below.
                  </p>
                )}

                <div className="contact-form__actions">
                  <button type="submit" className="contact-form__submit" disabled={status === 'submitting'}>
                    {status === 'submitting' ? 'Sending...' : 'Send Message'}
                  </button>
                  <a href={whatsappHref} target="_blank" rel="noopener noreferrer" className="contact-form__whatsapp-link">
                    or message us on WhatsApp instead
                  </a>
                </div>
              </form>
            )}
          </div>
        </div>
      </section>
    </>
  );
};

export default Contact;
