const express = require("express");
const router = express.Router();
const {
    AddMeals,
    getMeals


} = require("../controllers/mealsController");

// Create new nutrition plan
router.post("/", AddMeals);
router.get("/", getMeals);

// Get all plans

// Get plan by specific date

module.exports = router;
