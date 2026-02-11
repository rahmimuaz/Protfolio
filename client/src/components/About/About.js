import React from 'react';
import { FiCode, FiLayers, FiZap, FiCoffee } from 'react-icons/fi';
import { useScrollReveal } from '../../hooks/useScrollReveal';
import './About.css';

const About = () => {
  const [headerRef, headerVisible] = useScrollReveal();
  const [contentRef, contentVisible] = useScrollReveal(0.1);
  const [cardsRef, cardsVisible] = useScrollReveal(0.1);

  const highlights = [
    { icon: <FiCode />, number: '50+', label: 'Projects Completed' },
    { icon: <FiLayers />, number: '3+', label: 'Years Experience' },
    { icon: <FiZap />, number: '20+', label: 'Technologies' },
    { icon: <FiCoffee />, number: '∞', label: 'Cups of Coffee' },
  ];

  return (
    <section className="about section" id="about">
      <div className="container">
        <div
          ref={headerRef}
          className={`section-header reveal ${headerVisible ? 'active' : ''}`}
        >
          <p className="section-label">About Me</p>
          <h2 className="section-title">Passionate Developer & Designer</h2>
          <p className="section-subtitle">
            Turning ideas into reality through code and creativity
          </p>
        </div>

        <div className="about-grid">
          <div
            ref={contentRef}
            className={`about-text reveal-left ${contentVisible ? 'active' : ''}`}
          >
            <div className="about-text-content">
              <div className="about-tag">
                <span className="tag-line"></span>
                <span>My Story</span>
              </div>
              <h3 className="about-heading">
                I build things for the <span className="gradient-text">web</span>
              </h3>
              <p>
                I'm a passionate full-stack developer with a keen eye for design and a love 
                for creating seamless user experiences. With expertise in the MERN stack and 
                modern web technologies, I transform complex problems into elegant solutions.
              </p>
              <p>
                My journey in software development started with curiosity and has evolved into 
                a profession where I continuously push the boundaries of what's possible on the web. 
                I believe in writing clean, maintainable code and building applications that make 
                a real difference.
              </p>
              <p>
                When I'm not coding, you can find me exploring new technologies, contributing 
                to open-source projects, or sharing knowledge with the developer community.
              </p>

              <div className="about-tech-stack">
                <h4>Technologies I work with:</h4>
                <div className="tech-list">
                  {['JavaScript (ES6+)', 'React', 'Node.js', 'MongoDB', 'TypeScript', 'Express', 'Next.js', 'Python'].map((tech, i) => (
                    <span key={i} className="tech-item">
                      <span className="tech-arrow">▹</span> {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div
            ref={cardsRef}
            className={`about-highlights reveal-right ${cardsVisible ? 'active' : ''}`}
          >
            {highlights.map((item, index) => (
              <div
                key={index}
                className="highlight-card glass"
                style={{ animationDelay: `${index * 0.15}s` }}
              >
                <div className="highlight-icon">{item.icon}</div>
                <div className="highlight-info">
                  <span className="highlight-number">{item.number}</span>
                  <span className="highlight-label">{item.label}</span>
                </div>
              </div>
            ))}

            <div className="about-image-container">
              <div className="about-image-frame">
                <div className="about-image-placeholder">
                  <FiCode className="placeholder-icon" />
                  <span>Your Photo Here</span>
                </div>
                <div className="about-image-border"></div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Decorative */}
      <div className="about-decoration">
        <div className="decoration-line"></div>
      </div>
    </section>
  );
};

export default About;
