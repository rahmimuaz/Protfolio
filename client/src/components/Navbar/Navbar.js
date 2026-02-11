import React, { useState, useEffect, useRef, useCallback } from 'react';
import { FiMenu, FiX, FiGithub, FiLinkedin, FiTwitter } from 'react-icons/fi';
import './Navbar.css';

const NAV_LINKS = [
  { id: 'hero', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'contact', label: 'Contact' },
];

const SECTION_IDS = NAV_LINKS.map(l => l.id);

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');
  const ticking = useRef(false);

  useEffect(() => {
    const handleScroll = () => {
      if (ticking.current) return;
      ticking.current = true;

      requestAnimationFrame(() => {
        const scrollY = window.scrollY;
        setIsScrolled(scrollY > 50);

        // Track active section
        const scrollPos = scrollY + 200;
        for (let i = SECTION_IDS.length - 1; i >= 0; i--) {
          const el = document.getElementById(SECTION_IDS[i]);
          if (el && el.offsetTop <= scrollPos) {
            setActiveSection(SECTION_IDS[i]);
            break;
          }
        }

        ticking.current = false;
      });
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = useCallback((sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsMobileOpen(false);
    }
  }, []);

  return (
    <nav className={`navbar ${isScrolled ? 'scrolled' : ''}`}>
      <div className="navbar-container">
        <div className="navbar-logo hoverable" onClick={() => scrollToSection('hero')}>
          <span className="logo-bracket">&lt;</span>
          <span className="logo-text">RahmiMuaz</span>
          <span className="logo-bracket">/&gt;</span>
        </div>

        <div className={`navbar-links ${isMobileOpen ? 'mobile-open' : ''}`}>
          {NAV_LINKS.map((link, index) => (
            <button
              key={link.id}
              className={`nav-link ${activeSection === link.id ? 'active' : ''}`}
              onClick={() => scrollToSection(link.id)}
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <span className="nav-link-number">0{index + 1}.</span>
              {link.label}
              <span className="nav-link-line"></span>
            </button>
          ))}
          <a href="#contact" className="nav-cta" onClick={(e) => { e.preventDefault(); scrollToSection('contact'); }}>
            Let's Talk
          </a>
        </div>

        <div className="navbar-social">
          <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="social-icon hoverable">
            <FiGithub />
          </a>
          <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="social-icon hoverable">
            <FiLinkedin />
          </a>
          <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="social-icon hoverable">
            <FiTwitter />
          </a>
        </div>

        <button
          className="navbar-toggle hoverable"
          onClick={() => setIsMobileOpen(!isMobileOpen)}
          aria-label="Toggle menu"
        >
          {isMobileOpen ? <FiX /> : <FiMenu />}
        </button>
      </div>

      {isMobileOpen && <div className="mobile-overlay" onClick={() => setIsMobileOpen(false)} />}
    </nav>
  );
};

export default React.memo(Navbar);
