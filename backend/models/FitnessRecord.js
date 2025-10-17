const mongoose = require("mongoose");

const fitnessSchema = new mongoose.Schema({
  date: String,
  workoutTitle: String,
  exerciseName: String,
  sets: Number,
  reps: Number,
  weight: Number,
  notes: String,
});

const FitnessRecord = mongoose.model("FitnessRecord", fitnessSchema);

module.exports = FitnessRecord;
