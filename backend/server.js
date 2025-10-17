const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const MealModel = require("./models/Meal.js"); // correct path

const fitnessRoutes = require("./routes/fitness");
const workoutRoutes = require("./routes/workout");  // Renamed for clarity
const feedbackRoutes = require("./routes/feedbackRoutes");
const { getWorkoutProgress } = require("./controllers/WorkoutProgressReport"); 
const newNutritionEntryRoutes = require("./routes/newNutritionEntryRoutes");

const nutritionRoutes = require("./routes/nutritionScheduleRoutes");
const meals = require("./routes/meals.js");
const nutritionUserRoutes = require("./routes/nutritionUserRoutes.js");
const nutritionProgressRoutes = require("./routes/nutritionProgressRoutes");


// const workoutSessionRoutes = require("./routes/scheduleWorkouts");
const {
  createWorkoutSession,
  createWorkoutEntry
} = require('../backend/controllers/workoutSessionController');


require("dotenv").config();

const app = express();
app.use(cors());
app.use(express.json());

// MongoDB connection
mongoose.connect(process.env.MONGO_URI, { useNewUrlParser: true, useUnifiedTopology: true })
  .then(() => console.log("MongoDB Connected"))
  .catch((err) => console.log(err));

// Workout Schema (Updated version)
const WorkoutSchema = new mongoose.Schema({
  title: { type: String, required: true },  // Workout title is required
  exercises: { type: [String], required: true },  // Exercises are required
  duration: { type: Number, required: true },  // Duration of the workout (in minutes)
  calories: { type: Number, required: true },  // Calories burned
  date: { type: Date, default: Date.now },  // Date of the workout (default is current date)
});

// Avoid recompiling model error if using watch mode or server restart without clean cache
const Workout = mongoose.models.Workout || mongoose.model("Workout", WorkoutSchema);
const workoutSessionRoutes = require('./routes/scheduleWorkouts');

// Routes
const userRoutes = require("./routes/userRoutes");
app.use("/api/users", userRoutes);
app.use("/api/workout-sessions", workoutSessionRoutes);  // Your session routes
app.use("/api/feedback", feedbackRoutes);
app.use('/api/nutrition', nutritionRoutes);
app.use('/api/meals', meals);
app.use("/api", nutritionUserRoutes);
app.use("/api", nutritionProgressRoutes);


mongoose.connect("mongodb://localhost:27017/fitness-tracker", {
  useNewUrlParser: true,
  useUnifiedTopology: true,
});

app.use("/api/newnutritionentry", newNutritionEntryRoutes);

// Other API routes
app.use("/api/fitness", fitnessRoutes);


app.use("/api/workout-entry", createWorkoutEntry);
app.use("/api/nutrition-schedule", nutritionRoutes);

// Use workout routes for workout operations
app.use("/api/workouts", workoutRoutes);  // Workout routes will handle the workout-related logic

app.get("/api/progress", getWorkoutProgress);



app.post("/api/saveAllMeals", async (req, res) => {
  const { date, meals } = req.body;

  if (!date || !meals || !Array.isArray(meals)) {
    return res.status(400).json({ message: "Invalid data" });
  }

  try {
    // Save each meal with date in DB
    const mealsToSave = meals.map((m) => ({ ...m, date }));

    // Example with MongoDB:
    await MealModel.insertMany(mealsToSave);

    res.status(200).json({ message: "Meals saved successfully" });
  } catch (error) {
    console.error("Error saving meals:", error);
    res.status(500).json({ message: "Server error" });
  }
});




// Start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
