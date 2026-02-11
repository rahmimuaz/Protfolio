import React from 'react';
import {
  FiMonitor, FiServer, FiDatabase, FiTool,
  FiSmartphone, FiCloud
} from 'react-icons/fi';
import { useScrollReveal } from '../../hooks/useScrollReveal';
import './Skills.css';

const Skills = () => {
  const [headerRef, headerVisible] = useScrollReveal();
  const [skillsRef, skillsVisible] = useScrollReveal(0.05);

  const skillCategories = [
    {
      icon: <FiMonitor />,
      title: 'Frontend',
      color: '#6c63ff',
      skills: [
        { name: 'React / Next.js', level: 95 },
        { name: 'JavaScript / TypeScript', level: 90 },
        { name: 'HTML5 / CSS3', level: 95 },
        { name: 'Redux / Context API', level: 85 },
      ]
    },
    {
      icon: <FiServer />,
      title: 'Backend',
      color: '#00d4ff',
      skills: [
        { name: 'Node.js / Express', level: 92 },
        { name: 'Python / Django', level: 80 },
        { name: 'REST APIs / GraphQL', level: 88 },
        { name: 'Authentication / JWT', level: 90 },
      ]
    },
    {
      icon: <FiDatabase />,
      title: 'Database',
      color: '#ff6b6b',
      skills: [
        { name: 'MongoDB / Mongoose', level: 90 },
        { name: 'PostgreSQL / MySQL', level: 82 },
        { name: 'Redis', level: 75 },
        { name: 'Firebase', level: 85 },
      ]
    },
    {
      icon: <FiTool />,
      title: 'Tools & DevOps',
      color: '#ffd93d',
      skills: [
        { name: 'Git / GitHub', level: 92 },
        { name: 'Docker / Kubernetes', level: 70 },
        { name: 'CI/CD Pipelines', level: 75 },
        { name: 'Webpack / Vite', level: 85 },
      ]
    },
    {
      icon: <FiSmartphone />,
      title: 'Mobile',
      color: '#a855f7',
      skills: [
        { name: 'React Native', level: 82 },
        { name: 'Flutter', level: 65 },
        { name: 'Progressive Web Apps', level: 88 },
        { name: 'Responsive Design', level: 95 },
      ]
    },
    {
      icon: <FiCloud />,
      title: 'Cloud & Services',
      color: '#00ff88',
      skills: [
        { name: 'AWS / EC2 / S3', level: 78 },
        { name: 'Vercel / Netlify', level: 92 },
        { name: 'Heroku', level: 85 },
        { name: 'Cloudflare', level: 80 },
      ]
    }
  ];

  return (
    <section className="skills section" id="skills">
      <div className="container">
        <div
          ref={headerRef}
          className={`section-header reveal ${headerVisible ? 'active' : ''}`}
        >
          <p className="section-label">Skills</p>
          <h2 className="section-title">My Technical Arsenal</h2>
          <p className="section-subtitle">
            Technologies and tools I use to bring ideas to life
          </p>
        </div>

        <div
          ref={skillsRef}
          className={`skills-grid ${skillsVisible ? 'active' : ''}`}
        >
          {skillCategories.map((category, index) => (
            <div
              key={index}
              className="skill-card glass"
              style={{
                '--card-color': category.color,
                animationDelay: `${index * 0.1}s`
              }}
            >
              <div className="skill-card-header">
                <div className="skill-icon" style={{ color: category.color }}>
                  {category.icon}
                </div>
                <h3 className="skill-category-title">{category.title}</h3>
              </div>

              <div className="skill-bars">
                {category.skills.map((skill, i) => (
                  <div key={i} className="skill-bar-item">
                    <div className="skill-bar-header">
                      <span className="skill-name">{skill.name}</span>
                      <span className="skill-percent">{skill.level}%</span>
                    </div>
                    <div className="skill-bar-track">
                      <div
                        className="skill-bar-fill"
                        style={{
                          '--fill-width': `${skill.level}%`,
                          '--fill-color': category.color,
                          animationDelay: `${(index * 0.1) + (i * 0.1) + 0.3}s`
                        }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Hover glow effect */}
              <div className="skill-card-glow" style={{ background: category.color }}></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
