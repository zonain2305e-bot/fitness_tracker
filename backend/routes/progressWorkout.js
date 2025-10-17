const express = require('express');
const router = express.Router();

const ScheduleWorkout = require('../models/ScheduleWorkout');
const WorkoutEntry = require('../models/WorkoutEntry');

// GET /api/workout-progress
router.get('/workout-progress', async (req, res) => {
  try {
    const scheduleWorkouts = await ScheduleWorkout.find();
    const workoutEntries = await WorkoutEntry.find();

    const progress = [];

    scheduleWorkouts.forEach(scheduledWorkout => {
      const matchingEntry = workoutEntries.find(
        entry => entry.workoutName === scheduledWorkout.workoutName
      );

      if (matchingEntry) {
        scheduledWorkout.exercises.forEach(scheduledExercise => {
          const actual = matchingEntry.exercises.find(e => e.name === scheduledExercise.name);
          const completedSets = actual ? actual.setsCompleted : 0;
          const percent = Math.round(
            Math.min((completedSets / scheduledExercise.sets) * 100, 100)
          );

          progress.push({
            workoutName: scheduledWorkout.workoutName,
            exercise: scheduledExercise.name,
            progress: percent
          });
        });
      }
    });

    res.json(progress);
  } catch (error) {
    console.error('Error fetching workout progress:', error);
    res.status(500).json({ error: 'Internal Server Error' });
  }
});

module.exports = router;
