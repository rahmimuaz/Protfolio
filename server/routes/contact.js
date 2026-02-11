const express = require('express');
const router = express.Router();

// POST contact message
router.post('/', async (req, res) => {
  try {
    const { name, email, subject, message } = req.body;

    if (!name || !email || !message) {
      return res.status(400).json({
        success: false,
        message: 'Please provide name, email, and message'
      });
    }

    // In production, configure nodemailer with real SMTP credentials
    // For now, just acknowledge the message
    console.log('Contact message received:', { name, email, subject, message });

    res.json({
      success: true,
      message: 'Message received! I will get back to you soon.'
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

module.exports = router;
