// routes/nutrition.js
const express = require("express");
const router = express.Router();
const mongoose = require("mongoose");

// Define schema for nutrition records
const recordSchema = new mongoose.Schema({
  date: String,
  mealType: String,
  foodItem: String,
  calories: Number,
  protein: Number,
  carbs: Number,
  fats: Number,
});

// Create model for records (only once, check if already registered)
const NutritionRecord = mongoose.models.NutritionRecord || mongoose.model("NutritionRecord", recordSchema);

// POST route to handle nutrition data submission
router.post("/", async (req, res) => {
  try {
    const records = req.body.records;

    // Save each record to MongoDB
    const savedRecords = await NutritionRecord.insertMany(records);
    res.status(200).json({ message: "Records saved successfully", data: savedRecords });
  } catch (error) {
    res.status(500).json({ error: "Error saving records", details: error.message });
  }
});

module.exports = router;
