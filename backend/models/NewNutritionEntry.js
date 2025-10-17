const mongoose = require("mongoose");

const nutritionEntrySchema = new mongoose.Schema({
  date: {
    type: String,
    required: true,
  },
  meals: [
    {
      mealType: String,
      foodItem: String,
      calories: Number,
      protein: Number,
      carbs: Number,
      fat: Number,
    },
  ],
});

module.exports = mongoose.model("NewNutritionEntry", nutritionEntrySchema, "newnutritionentry");
