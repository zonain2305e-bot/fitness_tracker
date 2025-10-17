const mongoose = require("mongoose");

const foodItemSchema = new mongoose.Schema({
  name: String,
  calories: Number,
  protein: Number,
  carbs: Number,
  fat: Number,
});

const mealSchema = new mongoose.Schema({
  mealType: { type: String, required: true },
  foodItems: [foodItemSchema], // ✅ Array of food items
});

module.exports = mongoose.model("Meal", mealSchema, "meals");