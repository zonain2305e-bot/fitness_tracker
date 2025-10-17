const express = require('express');
const router = express.Router();
const mongoose = require('mongoose');

// Define the Workout schema and model (only compile once)
const WorkoutSchema = new mongoose.Schema({
  title: { type: String, required: true },
  exercises: { type: [String], required: true },
  date: { type: Date, default: Date.now },
});

const Workout = mongoose.models.Workout || mongoose.model('Workout', WorkoutSchema);

// POST new workout
router.post('/', async (req, res) => {
  try {
    console.log(req.body);
    const { title, exercises} = req.body;

    // Validate fields
    if (
      !title ||
      !exercises ||
      !Array.isArray(exercises) ||
      exercises.length === 0
    
    ) {
      return res.status(400).json({
        error: 'All fields are required: title, non-empty exercises array, duration, and calories',
      });
    }
    // Create and save workout
    const workout = new Workout({title,exercises});
    await workout.save();

    res.status(201).json(workout);
  } catch (err) {
    console.error('Save error:', err.message);
    res.status(400).json({ error: 'Failed to add workout', details: err.message });
  }
});

// GET all workout titles and exercises
router.get('/titles', async (req, res) => {
  try {
    const workouts = await Workout.find({}, 'title exercises').exec();
    res.status(200).json(workouts);
  } catch (err) {
    console.error('Error fetching workout titles:', err);
    res.status(500).json({ error: 'Failed to fetch workout titles' });
  }
});

// GET workout details by title (URL-encoded)
router.get('/details/:title', async (req, res) => {
  try {
    const decodedTitle = decodeURIComponent(req.params.title);
    const workout = await Workout.findOne({ title: decodedTitle }).exec();

    if (!workout) {
      return res.status(404).json({ error: 'Workout not found' });
    }

    res.status(200).json(workout);
  } catch (err) {
    console.error('Error fetching workout details:', err);
    res.status(500).json({ error: 'Failed to fetch workout details' });
  }
});

module.exports = router;

