const express = require("express");
const router = express.Router();
const {
  createNutritionSchedule,
  getAllNutritionSchedules,
  getNutritionByDate,
} = require("../controllers/nutritionController");

// Create new nutrition plan
router.post("/", createNutritionSchedule);

// Get all plans
router.get("/", getAllNutritionSchedules);

// Get plan by specific date
router.get("/:date", getNutritionByDate);

module.exports = router;
