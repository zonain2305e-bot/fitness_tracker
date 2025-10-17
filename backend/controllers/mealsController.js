const Meals = require("../models/Meals");

// POST: Save Nutrition Plan
const AddMeals = async (req, res) => {
  try {
    const { meal, items } = req.body;

    if (!meal || !items || !Array.isArray(items) || items.length === 0) {
      return res.status(400).json({ message: "Please provide meal and items array." });
    }

    const newMeal = new Meals({
      meal,
      items,
    });

    await newMeal.save();

    res.status(201).json({
      message: "Meal saved successfully!",
      data: newMeal,
    });
  } catch (error) {
    res.status(500).json({
      message: "Error saving meal",
      error: error.message,
    });
  }
};

// GET: Fetch All Meals
const getMeals = async (req, res) => {
  try {
    const meals = await Meals.find();
    res.json(meals);
  } catch (error) {
    res.status(500).json({
      message: "Error fetching meals",
      error: error.message,
    });
  }
};

module.exports = { AddMeals, getMeals };
