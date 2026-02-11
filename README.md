# 🚀 Portfolio — MERN Stack

A stunning, fully animated portfolio website built with the **MERN stack** (MongoDB, Express, React, Node.js) featuring interactive particle backgrounds, smooth scroll animations, and a modern dark UI — all styled with **local CSS** (no frameworks).

![React](https://img.shields.io/badge/React-18-61DAFB?logo=react)
![Node.js](https://img.shields.io/badge/Node.js-18+-339933?logo=nodedotjs)
![MongoDB](https://img.shields.io/badge/MongoDB-7-47A248?logo=mongodb)
![Express](https://img.shields.io/badge/Express-4-000000?logo=express)

---

## 📸 Features

| Feature | Description |
|---|---|
| **Interactive Particles** | Canvas-based particle network that reacts to mouse movement |
| **Typewriter Effect** | Auto-typing role titles in the hero section |
| **Custom Cursor** | Dot + follower cursor with hover/click states (desktop) |
| **Scroll Animations** | Elements reveal on scroll (fade, slide, scale) via IntersectionObserver |
| **Animated Skill Bars** | Progress bars fill with staggered delays when scrolled into view |
| **Project Filtering** | Filter projects by category with smooth transitions |
| **Glassmorphism UI** | Frosted glass cards with blur & border effects |
| **Floating Label Form** | Contact form with animated underline & label lift |
| **Responsive Design** | Fully mobile-first with hamburger menu |
| **Dark Theme** | Modern dark UI with gradient accents |
| **Scroll-to-Top** | Animated button appears on scroll |
| **Loading Screen** | Animated progress bar intro |

---

## 📁 Project Structure

```
Portfolio/
├── package.json                # Root — runs client + server together
│
├── server/                     # ⚙️ Backend (Express + MongoDB)
│   ├── package.json
│   ├── server.js               # Express server entry point
│   ├── seed.js                 # Seed database with sample projects
│   ├── models/
│   │   └── Project.js          # Mongoose schema for projects
│   └── routes/
│       ├── projects.js         # CRUD API: /api/projects
│       └── contact.js          # POST API: /api/contact
│
└── client/                     # 🎨 Frontend (React)
    ├── package.json
    ├── public/
    │   └── index.html
    └── src/
        ├── index.js            # React entry point
        ├── App.js              # Main app layout
        ├── styles/
        │   ├── global.css      # CSS variables, resets, keyframes
        │   └── App.css         # App background & layout
        ├── hooks/
        │   ├── useScrollReveal.js   # IntersectionObserver hook
        │   └── useTypewriter.js     # Typing animation hook
        └── components/
            ├── Loader/         # Animated loading screen
            ├── CustomCursor/   # Custom cursor with follower
            ├── Navbar/         # Glassmorphic fixed navbar
            ├── Hero/           # Particle canvas + typewriter
            ├── About/          # Bio + stats cards
            ├── Skills/         # 6-category animated skill bars
            ├── Projects/       # Filterable project grid
            ├── Contact/        # Contact form + info card
            └── Footer/         # Footer + scroll-to-top
```

---

## 🛠️ Prerequisites

Make sure you have the following installed:

- **Node.js** (v16 or higher) — [Download](https://nodejs.org/)
- **MongoDB** (v5 or higher) — [Download](https://www.mongodb.com/try/download/community)
  - *Or use [MongoDB Atlas](https://www.mongodb.com/atlas) (free cloud DB)*
- **npm** (comes with Node.js)

---

## ⚡ Quick Start

### 1. Clone & Install

```bash
# Navigate to the project
cd Portfolio

# Install all dependencies (root + server + client)
npm install
cd server && npm install
cd ../client && npm install
cd ..
```

### 2. Configure Environment

Create a `.env` file inside the `server/` folder:

```bash
# server/.env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/portfolio
```

> **Using MongoDB Atlas?** Replace the URI with your Atlas connection string:
> ```
> MONGODB_URI=mongodb+srv://<username>:<password>@cluster0.xxxxx.mongodb.net/portfolio
> ```

### 3. Start MongoDB

```bash
# If using local MongoDB, start it:
mongod
```

### 4. Seed the Database (Optional)

Populate the database with 6 sample projects:

```bash
npm run seed
```

### 5. Run the App

```bash
# Option A: Run both frontend + backend together
npm run dev

# Option B: Run separately
npm run server   # Express API on http://localhost:5000
npm run client   # React app on http://localhost:3000
```

### 6. Open in Browser

```
http://localhost:3000
```

> **Note:** The React app works with fallback data even if MongoDB/backend is not running. The backend is needed for the contact form and dynamic project management via API.

---

## 📡 API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| `GET` | `/api/projects` | Get all projects (supports `?category=fullstack&featured=true`) |
| `GET` | `/api/projects/:id` | Get single project by ID |
| `POST` | `/api/projects` | Create a new project |
| `PUT` | `/api/projects/:id` | Update a project |
| `DELETE` | `/api/projects/:id` | Delete a project |
| `POST` | `/api/contact` | Submit contact form message |

### Example: Add a New Project

```bash
curl -X POST http://localhost:5000/api/projects \
  -H "Content-Type: application/json" \
  -d '{
    "title": "My New Project",
    "description": "A cool project I built.",
    "technologies": ["React", "Node.js", "MongoDB"],
    "image": "https://example.com/image.jpg",
    "githubUrl": "https://github.com/myrepo",
    "liveUrl": "https://myproject.com",
    "category": "fullstack",
    "featured": true,
    "order": 1
  }'
```

---

## 🎨 Customization Guide

### Change Your Personal Info

| What | Where |
|------|-------|
| Name | `client/src/components/Hero/Hero.js` → `hero-name` span |
| Roles / titles | `client/src/components/Hero/Hero.js` → `WORDS` array |
| Bio / description | `client/src/components/About/About.js` |
| Skills & levels | `client/src/components/Skills/Skills.js` → `skillCategories` |
| Contact info | `client/src/components/Contact/Contact.js` → `contactInfo` |
| Social links | `client/src/components/Navbar/Navbar.js` and `Footer/Footer.js` |
| Profile photo | Replace the placeholder in `About/About.js` with an `<img>` tag |

### Change Colors / Theme

Edit the CSS variables in `client/src/styles/global.css`:

```css
:root {
  --accent-primary: #6c63ff;     /* Main accent — change this! */
  --accent-secondary: #00d4ff;   /* Secondary accent */
  --bg-primary: #0a0a0f;         /* Page background */
  --bg-secondary: #12121a;       /* Section alternating bg */
  --bg-card: #16162a;            /* Card backgrounds */
}
```

### Add Your Projects

Either use the API (see above) or edit the fallback data in:
`client/src/components/Projects/Projects.js` → `FALLBACK_PROJECTS` array.

---

## 🏗️ Build for Production

```bash
# Build the React app
npm run build

# The server will automatically serve the built files
# Set NODE_ENV=production and start:
cd server
NODE_ENV=production node server.js
```

The Express server serves the React build from `client/build/` in production mode.

---

## 📜 Available Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start both client & server concurrently |
| `npm run client` | Start React dev server (port 3000) |
| `npm run server` | Start Express dev server with nodemon (port 5000) |
| `npm run build` | Build React app for production |
| `npm run seed` | Seed MongoDB with sample projects |
| `npm run install-all` | Install deps for both server & client |

---

## 🧰 Tech Stack

**Frontend:**
- React 18
- React Router DOM
- Axios
- React Icons
- Local CSS (no frameworks)

**Backend:**
- Node.js + Express
- MongoDB + Mongoose
- Nodemailer (contact form)
- CORS + dotenv

**Dev Tools:**
- Concurrently (run both servers)
- Nodemon (auto-restart server)

---

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

---

Built with ❤️ and lots of ☕
