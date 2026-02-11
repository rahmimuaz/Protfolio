import React, { useState } from 'react';
import {
  FiSend, FiMail, FiMapPin, FiPhone,
  FiGithub, FiLinkedin, FiTwitter, FiCheck, FiAlertCircle
} from 'react-icons/fi';
import { useScrollReveal } from '../../hooks/useScrollReveal';
import axios from 'axios';
import './Contact.css';

const Contact = () => {
  const [headerRef, headerVisible] = useScrollReveal();
  const [formRef, formVisible] = useScrollReveal(0.1);
  const [infoRef, infoVisible] = useScrollReveal(0.1);

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [status, setStatus] = useState(null); // 'success', 'error', null
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [focusedField, setFocusedField] = useState(null);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const res = await axios.post('/api/contact', formData);
      if (res.data.success) {
        setStatus('success');
        setFormData({ name: '', email: '', subject: '', message: '' });
      }
    } catch (error) {
      setStatus('error');
    }

    setIsSubmitting(false);
    setTimeout(() => setStatus(null), 5000);
  };

  const contactInfo = [
    { icon: <FiMail />, label: 'Email', value: 'rahmi@example.com', link: 'mailto:rahmi@example.com' },
    { icon: <FiMapPin />, label: 'Location', value: 'Your City, Country', link: null },
    { icon: <FiPhone />, label: 'Phone', value: '+1 (234) 567-8900', link: 'tel:+12345678900' },
  ];

  const socialLinks = [
    { icon: <FiGithub />, label: 'GitHub', url: 'https://github.com' },
    { icon: <FiLinkedin />, label: 'LinkedIn', url: 'https://linkedin.com' },
    { icon: <FiTwitter />, label: 'Twitter', url: 'https://twitter.com' },
  ];

  return (
    <section className="contact section" id="contact">
      <div className="container">
        <div
          ref={headerRef}
          className={`section-header reveal ${headerVisible ? 'active' : ''}`}
        >
          <p className="section-label">Contact</p>
          <h2 className="section-title">Let's Work Together</h2>
          <p className="section-subtitle">
            Have a project in mind? Let's discuss how we can bring your ideas to life.
          </p>
        </div>

        <div className="contact-grid">
          {/* Contact Form */}
          <div
            ref={formRef}
            className={`contact-form-wrapper reveal-left ${formVisible ? 'active' : ''}`}
          >
            <form className="contact-form" onSubmit={handleSubmit}>
              <div className="form-row">
                <div className={`form-group ${focusedField === 'name' ? 'focused' : ''} ${formData.name ? 'has-value' : ''}`}>
                  <input
                    type="text"
                    name="name"
                    id="name"
                    value={formData.name}
                    onChange={handleChange}
                    onFocus={() => setFocusedField('name')}
                    onBlur={() => setFocusedField(null)}
                    required
                    autoComplete="name"
                  />
                  <label htmlFor="name">Your Name</label>
                  <div className="form-line"></div>
                </div>

                <div className={`form-group ${focusedField === 'email' ? 'focused' : ''} ${formData.email ? 'has-value' : ''}`}>
                  <input
                    type="email"
                    name="email"
                    id="email"
                    value={formData.email}
                    onChange={handleChange}
                    onFocus={() => setFocusedField('email')}
                    onBlur={() => setFocusedField(null)}
                    required
                    autoComplete="email"
                  />
                  <label htmlFor="email">Your Email</label>
                  <div className="form-line"></div>
                </div>
              </div>

              <div className={`form-group ${focusedField === 'subject' ? 'focused' : ''} ${formData.subject ? 'has-value' : ''}`}>
                <input
                  type="text"
                  name="subject"
                  id="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  onFocus={() => setFocusedField('subject')}
                  onBlur={() => setFocusedField(null)}
                  required
                />
                <label htmlFor="subject">Subject</label>
                <div className="form-line"></div>
              </div>

              <div className={`form-group ${focusedField === 'message' ? 'focused' : ''} ${formData.message ? 'has-value' : ''}`}>
                <textarea
                  name="message"
                  id="message"
                  rows="5"
                  value={formData.message}
                  onChange={handleChange}
                  onFocus={() => setFocusedField('message')}
                  onBlur={() => setFocusedField(null)}
                  required
                ></textarea>
                <label htmlFor="message">Your Message</label>
                <div className="form-line"></div>
              </div>

              <button
                type="submit"
                className={`submit-btn hoverable ${isSubmitting ? 'submitting' : ''}`}
                disabled={isSubmitting}
              >
                {isSubmitting ? (
                  <span className="btn-loader"></span>
                ) : (
                  <>
                    <span>Send Message</span>
                    <FiSend className="send-icon" />
                  </>
                )}
              </button>

              {/* Status Messages */}
              {status === 'success' && (
                <div className="form-status success">
                  <FiCheck /> Message sent successfully!
                </div>
              )}
              {status === 'error' && (
                <div className="form-status error">
                  <FiAlertCircle /> Something went wrong. Please try again.
                </div>
              )}
            </form>
          </div>

          {/* Contact Info */}
          <div
            ref={infoRef}
            className={`contact-info reveal-right ${infoVisible ? 'active' : ''}`}
          >
            <div className="info-card glass">
              <h3 className="info-title">Get in Touch</h3>
              <p className="info-text">
                I'm always open to discussing new projects, creative ideas, 
                or opportunities to be part of your vision.
              </p>

              <div className="info-items">
                {contactInfo.map((item, index) => (
                  <div key={index} className="info-item">
                    <div className="info-icon">{item.icon}</div>
                    <div className="info-details">
                      <span className="info-label">{item.label}</span>
                      {item.link ? (
                        <a href={item.link} className="info-value hoverable">{item.value}</a>
                      ) : (
                        <span className="info-value">{item.value}</span>
                      )}
                    </div>
                  </div>
                ))}
              </div>

              <div className="info-social">
                <h4>Follow Me</h4>
                <div className="info-social-links">
                  {socialLinks.map((social, index) => (
                    <a
                      key={index}
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="info-social-link hoverable"
                      aria-label={social.label}
                    >
                      {social.icon}
                    </a>
                  ))}
                </div>
              </div>
            </div>

            {/* Decorative Element */}
            <div className="contact-decoration">
              <div className="decoration-dots">
                {[...Array(25)].map((_, i) => (
                  <span key={i} className="dot"></span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
