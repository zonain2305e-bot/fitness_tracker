const express = require("express");
const router = express.Router();
const mongoose = require("mongoose");
const Meal = require("../models/Meal");
const NewNutritionEntry = require("../models/NewNutritionEntry");

// ✅ Route 1: Fetch meal types + food items
router.get("/getMeals", async (req, res) => {
  try {
    const meals = await Meal.find();

    // Group meals by mealType so frontend can use them in dropdown
    const grouped = meals.reduce((acc, meal) => {
      const type = meal.mealType;
      if (!acc[type]) acc[type] = [];
      acc[type].push({
        name: meal.foodItem,
        calories: meal.calories,
        protein: meal.protein,
        carbs: meal.carbs,
        fat: meal.fat,
      });
      return acc;
    }, {});

    const result = Object.keys(grouped).map((key) => ({
      mealType: key,
      foodItems: grouped[key],
    }));

    res.json(result);
  } catch (err) {
    console.error("❌ Error fetching meals:", err);
    res.status(500).json({ message: "Error fetching meals" });
  }
});

// ✅ Route 2: Save new nutrition entry
router.post("/saveEntry", async (req, res) => {
  try {
    const { date, meals } = req.body;

    if (!date || !meals || meals.length === 0) {
      return res.status(400).json({ message: "Date and meals are required" });
    }

    const newEntry = new NewNutritionEntry({ date, meals });
    await newEntry.save();

    res.status(201).json({ message: "✅ Nutrition entry saved successfully!" });
  } catch (error) {
    console.error("❌ Error saving entry:", error);
    res.status(500).json({ message: "Error saving nutrition entry" });
  }
});

module.exports = router;
