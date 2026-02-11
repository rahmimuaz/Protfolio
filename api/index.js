const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config({ path: require('path').join(__dirname, '..', 'server', '.env') });

const projectRoutes = require('../server/routes/projects');
const contactRoutes = require('../server/routes/contact');

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Connect to MongoDB (reuse connection in serverless)
let isConnected = false;
const connectDB = async () => {
  if (isConnected) return;
  const uri = process.env.MONGODB_URI;
  if (!uri) return;
  try {
    await mongoose.connect(uri);
    isConnected = true;
  } catch (err) {
    console.error('MongoDB connection error:', err.message);
  }
};

// Connect before handling requests
app.use(async (req, res, next) => {
  await connectDB();
  next();
});

// API Routes
app.use('/api/projects', projectRoutes);
app.use('/api/contact', contactRoutes);

// Health check
app.get('/api', (req, res) => {
  res.json({ status: 'ok', message: 'Portfolio API is running' });
});

module.exports = app;
