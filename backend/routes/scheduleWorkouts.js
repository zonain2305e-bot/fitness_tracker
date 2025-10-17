const express = require('express');
const router = express.Router();

const workoutSessionController = require('../controllers/workoutSessionController');

// POST route to save a workout session
router.post('/', workoutSessionController.createWorkoutSession);

module.exports = router;
