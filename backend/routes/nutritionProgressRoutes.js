const express = require("express");
const router = express.Router();
const MealSchedule = require("../models/Meal"); // planned meals
const NewNutritionEntry = require("../models/NewNutritionEntry"); // actual entries

// Utility function for % comparison
const getPercentage = (actual, planned) => {
  if (!planned || planned === 0) return 0;
  return Math.min(100, Math.round((actual / planned) * 100));
};

// Utility for remarks
const getRemark = (avg) => {
  if (avg >= 90) return "🌟 Excellent Consistency!";
  if (avg >= 75) return "💪 Good Effort — Keep it up!";
  if (avg >= 60) return "⚖️ Fair — Improve portion control.";
  return "🚨 Needs Improvement — Track meals closely.";
};

// 📘 API: Compare planned (meal_schedules) and actual (newnutritionentry)
router.get("/nutrition-progress", async (req, res) => {
  try {
    const plannedMeals = await MealSchedule.find();
    const actualEntries = await NewNutritionEntry.find();

    // Get unique dates from planned meals
    const uniqueDates = [
      ...new Set(plannedMeals.map((meal) => meal.date)),
    ];

    const progressData = uniqueDates.map((date) => {
      const plannedForDate = plannedMeals.filter((m) => m.date === date);
      const actualForDate = actualEntries.find((e) => e.date === date);

      const plannedTotals = { calories: 0, protein: 0, carbs: 0, fat: 0 };
      const actualTotals = { calories: 0, protein: 0, carbs: 0, fat: 0 };

      // Sum up planned totals
      plannedForDate.forEach((m) => {
        plannedTotals.calories += m.calories;
        plannedTotals.protein += m.protein;
        plannedTotals.carbs += m.carbs;
        plannedTotals.fat += m.fat;
      });

      // Sum up actual totals
      if (actualForDate && actualForDate.meals.length > 0) {
        actualForDate.meals.forEach((meal) => {
          actualTotals.calories += meal.calories;
          actualTotals.protein += meal.protein;
          actualTotals.carbs += meal.carbs;
          actualTotals.fat += meal.fat;
        });
      }

      // Calculate % match
      const comparison = {
        calories: getPercentage(actualTotals.calories, plannedTotals.calories),
        protein: getPercentage(actualTotals.protein, plannedTotals.protein),
        carbs: getPercentage(actualTotals.carbs, plannedTotals.carbs),
        fat: getPercentage(actualTotals.fat, plannedTotals.fat),
      };

      const avgPercentage = Math.round(
        (comparison.calories +
          comparison.protein +
          comparison.carbs +
          comparison.fat) /
          4
      );

      const remark = getRemark(avgPercentage);

      return {
        date,
        plannedTotals,
        actualTotals,
        comparison,
        avgPercentage,
        remark,
      };
    });

    res.json(progressData);
  } catch (err) {
    console.error("Error generating nutrition progress:", err);
    res.status(500).json({ error: "Server error" });
  }
});

module.exports = router;
