import React, { useEffect, useRef, useMemo } from 'react';
import { FiArrowDown, FiGithub, FiLinkedin, FiMail } from 'react-icons/fi';
import { useTypewriter } from '../../hooks/useTypewriter';
import './Hero.css';

const WORDS = ['Full Stack Developer', 'UI/UX Enthusiast', 'Problem Solver', 'Creative Coder'];

const Hero = () => {
  const canvasRef = useRef(null);
  const isVisibleRef = useRef(true);
  const typedText = useTypewriter(WORDS, 120, 80, 2000);

  // Particle animation — optimized
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');

    let animationId;
    let particles = [];
    const mouse = { x: null, y: null };
    const MOUSE_RADIUS_SQ = 150 * 150; // squared to avoid sqrt
    const CONNECT_DIST_SQ = 100 * 100; // squared

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      init();
    };

    const init = () => {
      particles = [];
      // Fewer particles — cap at 60
      const count = Math.min(60, Math.floor((canvas.width * canvas.height) / 18000));
      for (let i = 0; i < count; i++) {
        particles.push({
          x: Math.random() * canvas.width,
          y: Math.random() * canvas.height,
          size: Math.random() * 1.8 + 0.5,
          speedX: (Math.random() - 0.5) * 0.5,
          speedY: (Math.random() - 0.5) * 0.5,
          opacity: Math.random() * 0.4 + 0.1,
        });
      }
    };

    resize();
    window.addEventListener('resize', resize);

    // Pause animation when hero not visible
    const observer = new IntersectionObserver(
      ([entry]) => { isVisibleRef.current = entry.isIntersecting; },
      { threshold: 0 }
    );
    const heroSection = canvas.closest('.hero');
    if (heroSection) observer.observe(heroSection);

    const animate = () => {
      animationId = requestAnimationFrame(animate);

      // Skip rendering when off-screen
      if (!isVisibleRef.current) return;

      ctx.clearRect(0, 0, canvas.width, canvas.height);

      const len = particles.length;

      // Update & draw particles
      for (let i = 0; i < len; i++) {
        const p = particles[i];
        p.x += p.speedX;
        p.y += p.speedY;

        if (p.x > canvas.width) p.x = 0;
        else if (p.x < 0) p.x = canvas.width;
        if (p.y > canvas.height) p.y = 0;
        else if (p.y < 0) p.y = canvas.height;

        // Mouse repulsion (using squared dist — no sqrt!)
        if (mouse.x !== null) {
          const dx = mouse.x - p.x;
          const dy = mouse.y - p.y;
          const distSq = dx * dx + dy * dy;
          if (distSq < MOUSE_RADIUS_SQ) {
            const force = (MOUSE_RADIUS_SQ - distSq) / MOUSE_RADIUS_SQ * 0.02;
            p.x -= dx * force;
            p.y -= dy * force;
          }
        }

        ctx.fillStyle = `rgba(108,99,255,${p.opacity})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, 6.2832); // 2*PI
        ctx.fill();
      }

      // Connect particles — squared distance, single strokeStyle batch
      ctx.strokeStyle = 'rgba(108,99,255,0.08)';
      ctx.lineWidth = 0.5;
      for (let a = 0; a < len; a++) {
        for (let b = a + 1; b < len; b++) {
          const dx = particles[a].x - particles[b].x;
          const dy = particles[a].y - particles[b].y;
          const distSq = dx * dx + dy * dy;
          if (distSq < CONNECT_DIST_SQ) {
            ctx.globalAlpha = (1 - distSq / CONNECT_DIST_SQ) * 0.15;
            ctx.beginPath();
            ctx.moveTo(particles[a].x, particles[a].y);
            ctx.lineTo(particles[b].x, particles[b].y);
            ctx.stroke();
          }
        }
      }
      ctx.globalAlpha = 1;
    };

    const handleMouseMove = (e) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
    };
    const handleMouseLeave = () => {
      mouse.x = null;
      mouse.y = null;
    };

    canvas.addEventListener('mousemove', handleMouseMove, { passive: true });
    canvas.addEventListener('mouseleave', handleMouseLeave);

    animationId = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener('resize', resize);
      canvas.removeEventListener('mousemove', handleMouseMove);
      canvas.removeEventListener('mouseleave', handleMouseLeave);
      observer.disconnect();
    };
  }, []);

  const scrollToProjects = () => {
    document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="hero" id="hero">
      <canvas ref={canvasRef} className="hero-particles" />

      <div className="hero-content">
        <div className="hero-badge">
          <span className="badge-dot"></span>
          Available for work
        </div>

        <h1 className="hero-title">
          <span className="hero-greeting">Hello, I'm</span>
          <span className="hero-name">Rahmi Muaz</span>
          <span className="hero-role">
            <span className="typed-text">{typedText}</span>
            <span className="typed-cursor">|</span>
          </span>
        </h1>

        <p className="hero-description">
          I craft exceptional digital experiences with clean code and creative design.
          Specializing in building full-stack applications that are both beautiful and performant.
        </p>

        <div className="hero-actions">
          <button className="hero-btn primary hoverable" onClick={scrollToProjects}>
            <span>View My Work</span>
            <FiArrowDown className="btn-icon" />
          </button>
          <a href="#contact" className="hero-btn secondary hoverable" onClick={(e) => {
            e.preventDefault();
            document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
          }}>
            <span>Get In Touch</span>
          </a>
        </div>

        <div className="hero-social">
          <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="hero-social-link hoverable">
            <FiGithub />
          </a>
          <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="hero-social-link hoverable">
            <FiLinkedin />
          </a>
          <a href="mailto:rahmi@example.com" className="hero-social-link hoverable">
            <FiMail />
          </a>
          <div className="hero-social-line"></div>
        </div>
      </div>

      <div className="hero-scroll-indicator hoverable" onClick={scrollToProjects}>
        <div className="scroll-mouse">
          <div className="scroll-wheel"></div>
        </div>
        <span>Scroll Down</span>
      </div>

      {/* Decorative Elements */}
      <div className="hero-glow hero-glow-1"></div>
      <div className="hero-glow hero-glow-2"></div>
      <div className="hero-grid-lines"></div>
    </section>
  );
};

export default React.memo(Hero);
