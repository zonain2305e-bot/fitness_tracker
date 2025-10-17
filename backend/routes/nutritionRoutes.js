// routes/nutritionRoutes.js

const express = require('express');
const router = express.Router();

const {
  addNutritionEntry,
  getAllNutritionEntries,
} = require('../controllers/nutritionTracker');

// Routes
router.post('/', addNutritionEntry);
router.get('/', getAllNutritionEntries);

module.exports = router;
