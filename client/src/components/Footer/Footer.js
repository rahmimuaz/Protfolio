import React, { useState, useEffect } from 'react';
import {
  FiGithub, FiLinkedin, FiTwitter, FiMail,
  FiHeart, FiArrowUp
} from 'react-icons/fi';
import './Footer.css';

const Footer = () => {
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 500);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const currentYear = new Date().getFullYear();

  const footerLinks = [
    { id: 'hero', label: 'Home' },
    { id: 'about', label: 'About' },
    { id: 'skills', label: 'Skills' },
    { id: 'projects', label: 'Projects' },
    { id: 'contact', label: 'Contact' },
  ];

  const socialLinks = [
    { icon: <FiGithub />, url: 'https://github.com', label: 'GitHub' },
    { icon: <FiLinkedin />, url: 'https://linkedin.com', label: 'LinkedIn' },
    { icon: <FiTwitter />, url: 'https://twitter.com', label: 'Twitter' },
    { icon: <FiMail />, url: 'mailto:rahmi@example.com', label: 'Email' },
  ];

  return (
    <footer className="footer">
      <div className="footer-glow"></div>

      <div className="container">
        <div className="footer-content">
          {/* Logo & Description */}
          <div className="footer-brand">
            <div className="footer-logo">
              <span className="logo-bracket">&lt;</span>
              <span className="logo-text">RahmiMuaz</span>
              <span className="logo-bracket">/&gt;</span>
            </div>
            <p className="footer-description">
              Building digital experiences with passion, creativity, and clean code. 
              Let's create something amazing together.
            </p>
          </div>

          {/* Quick Links */}
          <div className="footer-links">
            <h4 className="footer-heading">Quick Links</h4>
            {footerLinks.map((link) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                className="footer-link hoverable"
                onClick={(e) => {
                  e.preventDefault();
                  document.getElementById(link.id)?.scrollIntoView({ behavior: 'smooth' });
                }}
              >
                <span className="link-arrow">→</span>
                {link.label}
              </a>
            ))}
          </div>

          {/* Social Links */}
          <div className="footer-social-section">
            <h4 className="footer-heading">Connect</h4>
            <div className="footer-social-grid">
              {socialLinks.map((social, index) => (
                <a
                  key={index}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="footer-social-link hoverable"
                  aria-label={social.label}
                >
                  {social.icon}
                  <span>{social.label}</span>
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="footer-bottom">
          <div className="footer-line"></div>
          <div className="footer-bottom-content">
            <p className="footer-copyright">
              © {currentYear} Rahmi Muaz. Crafted with <FiHeart className="heart-icon" /> and lots of ☕
            </p>
            <p className="footer-tech">
              Built with React, Node.js & MongoDB
            </p>
          </div>
        </div>
      </div>

      {/* Scroll to Top */}
      <button
        className={`scroll-top-btn hoverable ${showScrollTop ? 'visible' : ''}`}
        onClick={scrollToTop}
        aria-label="Scroll to top"
      >
        <FiArrowUp />
      </button>
    </footer>
  );
};

export default Footer;
