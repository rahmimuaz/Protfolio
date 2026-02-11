const mongoose = require('mongoose');
require('dotenv').config();
const Project = require('./models/Project');

const projects = [
  {
    title: 'E-Commerce Platform',
    description: 'A full-stack e-commerce platform with payment integration, user authentication, and admin dashboard.',
    longDescription: 'Built a comprehensive e-commerce solution featuring product catalog, shopping cart, Stripe payment integration, JWT authentication, order management, and a full admin panel for inventory management.',
    technologies: ['React', 'Node.js', 'MongoDB', 'Express', 'Stripe', 'Redux'],
    image: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=800',
    githubUrl: 'https://github.com',
    liveUrl: 'https://example.com',
    category: 'fullstack',
    featured: true,
    order: 1
  },
  {
    title: 'Real-Time Chat App',
    description: 'A real-time messaging application with group chats, file sharing, and video calls.',
    longDescription: 'Developed a real-time chat application using WebSockets for instant messaging, supporting group conversations, file uploads, emoji reactions, and WebRTC-based video calling.',
    technologies: ['React', 'Socket.io', 'Node.js', 'MongoDB', 'WebRTC'],
    image: 'https://images.unsplash.com/photo-1611746872915-64382b5c76da?w=800',
    githubUrl: 'https://github.com',
    liveUrl: 'https://example.com',
    category: 'fullstack',
    featured: true,
    order: 2
  },
  {
    title: 'AI Dashboard',
    description: 'An analytics dashboard powered by machine learning for business insights.',
    longDescription: 'Created an intelligent analytics dashboard that uses ML models to provide predictive analytics, data visualization with D3.js, and automated report generation.',
    technologies: ['React', 'Python', 'TensorFlow', 'D3.js', 'FastAPI'],
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800',
    githubUrl: 'https://github.com',
    liveUrl: 'https://example.com',
    category: 'fullstack',
    featured: true,
    order: 3
  },
  {
    title: 'Social Media App',
    description: 'A modern social media platform with posts, stories, and real-time notifications.',
    longDescription: 'Built a feature-rich social media platform with infinite scroll feed, stories feature, real-time notifications, user profiles, follow system, and content moderation.',
    technologies: ['React Native', 'Node.js', 'GraphQL', 'MongoDB', 'Firebase'],
    image: 'https://images.unsplash.com/photo-1611162617474-5b21e879e113?w=800',
    githubUrl: 'https://github.com',
    liveUrl: 'https://example.com',
    category: 'mobile',
    featured: false,
    order: 4
  },
  {
    title: 'Task Management System',
    description: 'A Kanban-style project management tool with drag-and-drop functionality.',
    longDescription: 'Developed a project management application featuring Kanban boards, drag-and-drop task management, team collaboration, deadline tracking, and automated email reminders.',
    technologies: ['React', 'TypeScript', 'Node.js', 'PostgreSQL', 'Redis'],
    image: 'https://images.unsplash.com/photo-1507925921958-8a62f3d1a50d?w=800',
    githubUrl: 'https://github.com',
    liveUrl: 'https://example.com',
    category: 'fullstack',
    featured: false,
    order: 5
  },
  {
    title: 'Weather Forecast App',
    description: 'A beautiful weather app with interactive maps and 7-day forecasts.',
    longDescription: 'Created an elegant weather application with geolocation support, interactive weather maps, hourly and weekly forecasts, severe weather alerts, and beautiful weather-based UI themes.',
    technologies: ['React', 'OpenWeather API', 'Mapbox', 'CSS Animations'],
    image: 'https://images.unsplash.com/photo-1592210454359-9043f067919b?w=800',
    githubUrl: 'https://github.com',
    liveUrl: 'https://example.com',
    category: 'frontend',
    featured: false,
    order: 6
  }
];

async function seed() {
  try {
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/portfolio');
    console.log('Connected to MongoDB');

    await Project.deleteMany({});
    console.log('Cleared existing projects');

    await Project.insertMany(projects);
    console.log(`Seeded ${projects.length} projects`);

    await mongoose.connection.close();
    console.log('Done!');
  } catch (error) {
    console.error('Seed error:', error.message);
    process.exit(1);
  }
}

seed();
