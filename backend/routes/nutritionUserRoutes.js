const express = require("express");
const router = express.Router();
const NutritionEntry = require("../models/nutritionentry");

// POST nutrition entry
router.post("/nutritionentries", async (req, res) => {
  try {
    const newEntry = new NutritionEntry(req.body);
    await newEntry.save();
    res.status(201).json({ message: "Nutrition entry saved successfully!" });
  } catch (error) {
    console.error("Error saving nutrition entry:", error);
    res.status(500).json({ message: "Error saving entry", error });
  }
});

// GET all entries
router.get("/nutritionentries", async (req, res) => {
  try {
    const entries = await NutritionEntry.find();
    res.json(entries);
  } catch (error) {
    res.status(500).json({ message: "Error fetching entries", error });
  }
});

module.exports = router;