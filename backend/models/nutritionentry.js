const mongoose = require("mongoose");

const nutritionEntrySchema = new mongoose.Schema({
  date: { type: String, required: true },
  meals: [
    {
      mealType: { type: String, required: true },
      foodItem: { type: String, required: true },
      calories: { type: Number, required: true },
      protein: { type: Number, required: true },
      carbs: { type: Number, required: true },
      fat: { type: Number, required: true },
    },
  ],
});

module.exports = mongoose.model("NutritionEntry", nutritionEntrySchema, "nutritionentries");