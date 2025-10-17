const express = require('express');
const Feedback = require('../models/Feedback');
const router = express.Router();

// Route to submit feedback
router.post('/submit', async (req, res) => {
  const { name, email, rating, comments } = req.body;

  const newFeedback = new Feedback({
    name,
    email,
    rating,
    comments
  });

  try {
    await newFeedback.save();
    res.status(201).json({ message: 'Feedback submitted successfully!' });
  } catch (err) {
    res.status(500).json({ error: 'Failed to submit feedback', details: err });
  }
});

router.get('/user/:email', async (req, res) => {
    try {
      const feedbacks = await Feedback.find({ email: req.params.email });
      res.json(feedbacks);
    } catch (err) {
      res.status(500).json({ error: 'Error fetching user feedback' });
    }
  });
  


module.exports = router;
