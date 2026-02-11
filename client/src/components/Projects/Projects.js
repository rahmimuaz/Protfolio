import React, { useState, useEffect, useMemo } from 'react';
import { FiExternalLink, FiGithub, FiFilter } from 'react-icons/fi';
import { useScrollReveal } from '../../hooks/useScrollReveal';
import axios from 'axios';
import './Projects.css';

// Static fallback data — defined outside component so it's never recreated
const FALLBACK_PROJECTS = [
  {
    _id: '1',
    title: 'E-Commerce Platform',
    description: 'A full-stack e-commerce platform with payment integration, user authentication, and admin dashboard.',
    technologies: ['React', 'Node.js', 'MongoDB', 'Express', 'Stripe', 'Redux'],
    image: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=800',
    githubUrl: 'https://github.com',
    liveUrl: 'https://example.com',
    category: 'fullstack',
    featured: true,
  },
  {
    _id: '2',
    title: 'Real-Time Chat App',
    description: 'A real-time messaging application with group chats, file sharing, and video calls.',
    technologies: ['React', 'Socket.io', 'Node.js', 'MongoDB', 'WebRTC'],
    image: 'https://images.unsplash.com/photo-1611746872915-64382b5c76da?w=800',
    githubUrl: 'https://github.com',
    liveUrl: 'https://example.com',
    category: 'fullstack',
    featured: true,
  },
  {
    _id: '3',
    title: 'AI Dashboard',
    description: 'An analytics dashboard powered by machine learning for business insights.',
    technologies: ['React', 'Python', 'TensorFlow', 'D3.js', 'FastAPI'],
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800',
    githubUrl: 'https://github.com',
    liveUrl: 'https://example.com',
    category: 'fullstack',
    featured: true,
  },
  {
    _id: '4',
    title: 'Social Media App',
    description: 'A modern social media platform with posts, stories, and real-time notifications.',
    technologies: ['React Native', 'Node.js', 'GraphQL', 'MongoDB', 'Firebase'],
    image: 'https://images.unsplash.com/photo-1611162617474-5b21e879e113?w=800',
    githubUrl: 'https://github.com',
    liveUrl: 'https://example.com',
    category: 'mobile',
    featured: false,
  },
  {
    _id: '5',
    title: 'Task Management System',
    description: 'A Kanban-style project management tool with drag-and-drop functionality.',
    technologies: ['React', 'TypeScript', 'Node.js', 'PostgreSQL', 'Redis'],
    image: 'https://images.unsplash.com/photo-1507925921958-8a62f3d1a50d?w=800',
    githubUrl: 'https://github.com',
    liveUrl: 'https://example.com',
    category: 'fullstack',
    featured: false,
  },
  {
    _id: '6',
    title: 'Weather Forecast App',
    description: 'A beautiful weather app with interactive maps and 7-day forecasts.',
    technologies: ['React', 'OpenWeather API', 'Mapbox', 'CSS Animations'],
    image: 'https://images.unsplash.com/photo-1592210454359-9043f067919b?w=800',
    githubUrl: 'https://github.com',
    liveUrl: 'https://example.com',
    category: 'frontend',
    featured: false,
  }
];

const FILTERS = ['all', 'fullstack', 'frontend', 'backend', 'mobile'];

const ProjectCard = React.memo(({ project, index }) => (
  <div
    className="project-card"
    style={{ animationDelay: `${index * 0.12}s` }}
  >
    <div className="project-image">
      <img
        src={project.image}
        alt={project.title}
        loading="lazy"
        onError={(e) => { e.target.style.display = 'none'; }}
      />
      <div className="project-image-overlay">
        <div className="project-links">
          {project.githubUrl && (
            <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" className="project-link hoverable">
              <FiGithub />
              <span>Code</span>
            </a>
          )}
          {project.liveUrl && (
            <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="project-link hoverable">
              <FiExternalLink />
              <span>Live</span>
            </a>
          )}
        </div>
      </div>
      {project.featured && <div className="project-badge">Featured</div>}
    </div>

    <div className="project-content">
      <span className="project-category">{project.category}</span>
      <h3 className="project-title">{project.title}</h3>
      <p className="project-description">{project.description}</p>
      <div className="project-tech">
        {project.technologies.map((tech, i) => (
          <span key={i} className="tech-tag">{tech}</span>
        ))}
      </div>
    </div>

    <div className="project-card-glow"></div>
  </div>
));

const Projects = () => {
  const [headerRef, headerVisible] = useScrollReveal();
  const [gridRef, gridVisible] = useScrollReveal(0.05);
  const [projects, setProjects] = useState(FALLBACK_PROJECTS);
  const [activeFilter, setActiveFilter] = useState('all');

  useEffect(() => {
    const fetchProjects = async () => {
      try {
        const res = await axios.get('/api/projects');
        if (res.data.success && res.data.data.length > 0) {
          setProjects(res.data.data);
        }
      } catch (error) {
        // Fallback already set as default state
      }
    };
    fetchProjects();
  }, []);

  // Memoize filtered list
  const filteredProjects = useMemo(() => {
    if (activeFilter === 'all') return projects;
    return projects.filter(p => p.category === activeFilter);
  }, [projects, activeFilter]);

  return (
    <section className="projects section" id="projects">
      <div className="container">
        <div
          ref={headerRef}
          className={`section-header reveal ${headerVisible ? 'active' : ''}`}
        >
          <p className="section-label">Projects</p>
          <h2 className="section-title">Featured Work</h2>
          <p className="section-subtitle">
            A collection of projects that showcase my skills and passion for development
          </p>
        </div>

        <div className={`projects-filters reveal ${headerVisible ? 'active' : ''}`}>
          <FiFilter className="filter-icon" />
          {FILTERS.map((filter) => (
            <button
              key={filter}
              className={`filter-btn ${activeFilter === filter ? 'active' : ''}`}
              onClick={() => setActiveFilter(filter)}
            >
              {filter.charAt(0).toUpperCase() + filter.slice(1)}
            </button>
          ))}
        </div>

        <div
          ref={gridRef}
          className={`projects-grid ${gridVisible ? 'active' : ''}`}
        >
          {filteredProjects.map((project, index) => (
            <ProjectCard key={project._id} project={project} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default React.memo(Projects);
