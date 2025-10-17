const mongoose = require("mongoose");

const mealSchema = new mongoose.Schema({
  mealType: { type: String, required: true },
  foodItem: { type: String, required: true },
  calories: { type: Number, required: true },
  protein: { type: Number, required: true },
  carbs: { type: Number, required: true },
  fat: { type: Number, required: true },
});

const nutritionScheduleSchema = new mongoose.Schema({
  date: { type: String, required: true },
  meals: [mealSchema],
});

//module.exports = mongoose.model("NutritionSchedule", nutritionScheduleSchema);

module.exports = mongoose.model(
  "NutritionSchedule",
  nutritionScheduleSchema,
  "nutritionschedules"
);