const ScheduleWorkout = require('../models/ScheduleWorkout'); // assuming you have model in models folder
const EntryWorkout = require('../models/WorkoutEntry'); // assuming you have model in models folder

// Save workout session to MongoDB
exports.createWorkoutSession = async (req, res) => {
  try {
    const { date, workout, exercises } = req.body;

    // Basic validation
    if (!date || !workout || !exercises || !Array.isArray(exercises) || exercises.length === 0) {
      return res.status(400).json({ error: 'Date, workout, and exercises are required.' });
    }

    // Create new workout session document
    const newSession = new ScheduleWorkout({
      date,
      workout,
      exercises
    });

    // Save to DB
    const savedSession = await newSession.save();

    res.status(201).json({ message: 'Workout session saved successfully', data: savedSession });
  } catch (error) {
    console.error('Error saving workout session:', error);
    res.status(500).json({ error: 'Server error saving workout session' });
  }
};


exports.createWorkoutEntry = async (req, res) => {
  try {
    const { date, workout, exercises } = req.body;

    // Basic validation
    if (!date || !workout || !exercises || !Array.isArray(exercises) || exercises.length === 0) {
      return res.status(400).json({ error: 'Date, workout, and exercises are required.' });
    }

    // Create new workout session document
    const newSession = new EntryWorkout({
      date,
      workout,
      exercises
    });

    // Save to DB
    const savedSession = await newSession.save();

    res.status(201).json({ message: 'Workout session saved successfully', data: savedSession });
  } catch (error) {
    console.error('Error saving workout session:', error);
    res.status(500).json({ error: 'Server error saving workout session' });
  }
};
