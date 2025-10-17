const NutritionSchedule = require("../models/nutritionScheduleModel");
////enter meals


////enter meals
// POST: Save Nutrition Plan
const createNutritionSchedule = async (req, res) => {
  try {
    const { meal, items } = req.body;
    


    if (!meal || !items || meal.length === 0) {
      return res.status(400).json({ message: "Please provide date and at least one meal." });
    }

    const newPlan = new NutritionSchedule({ meal, items });
    await newPlan.save();

    res.status(201).json({ message: "Nutrition schedule saved successfully!", data: newPlan });
  } catch (error) {
    console.error("Error saving nutrition plan:", error);
    res.status(500).json({ message: "Server error while saving nutrition plan" });
  }
};

// GET: Get All Nutrition Plans
const getAllNutritionSchedules = async (req, res) => {
  try {
    const allPlans = await NutritionSchedule.find();
    res.status(200).json(allPlans);
  } catch (error) {
    console.error("Error fetching nutrition plans:", error);
    res.status(500).json({ message: "Server error fetching nutrition plans" });
  }
};

// GET by Date
const getNutritionByDate = async (req, res) => {
  try {
    const { date } = req.params;
    const plan = await NutritionSchedule.findOne({ date });
    if (!plan) {
      return res.status(404).json({ message: "No nutrition plan found for this date" });
    }
    res.status(200).json(plan);
  } catch (error) {
    console.error("Error fetching plan by date:", error);
    res.status(500).json({ message: "Server error fetching plan by date" });
  }
};

module.exports = { createNutritionSchedule, getAllNutritionSchedules, getNutritionByDate };
