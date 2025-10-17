const mongoose = require('mongoose');

const exerciseSchema = new mongoose.Schema({
  name: { type: String, required: true },
  sets: { type: Number, required: true },
  reps: { type: Number, required: true },
  weight: { type: Number, required: true }
});

const workoutSessionSchema = new mongoose.Schema({
  date: { type: Date, required: true },
  workout: { type: String, required: true },
  exercises: [exerciseSchema]
}, {
  timestamps: true
});

const ScheduleWorkout = mongoose.model('ScheduleWorkout', workoutSessionSchema);

module.exports = ScheduleWorkout;
