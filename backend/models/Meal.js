
const mongoose = require("mongoose");

const MealSchema = new mongoose.Schema({
  date: {
    type: String, // or use Date if you want
    required: true,
  },
  mealType: {
    type: String,
    required: true,
  },
  foodItem: {
    type: Array,
    required: true,
  },
  calories: {
    type: Number,
    required: true,
  },
  protein: {
    type: Number,
    required: true,
  },
  carbs: {
    type: Number,
    required: true,
  },
  fat: {
    type: Number,
    required: true,
  },
});

const MealModel = mongoose.model("Meal_shedule", MealSchema);

module.exports = MealModel;
