const mongoose = require('mongoose');

const exerciseSchema = new mongoose.Schema({
  name: { type: String, required: true },
  sets: { type: Number, required: true },
  reps: { type: Number, required: true },
  weight: { type: Number, required: true }
});

const WorkoutEntrySchema = new mongoose.Schema({
  date: { type: Date, required: true },
  workout: { type: String, required: true },
  exercises: [exerciseSchema]  // Change here from [String] to array of exerciseSchema
});

// Avoid OverwriteModelError
const WorkoutEntry = mongoose.models.WorkoutEntry || mongoose.model('WorkoutEntry', WorkoutEntrySchema);

module.exports = WorkoutEntry;
