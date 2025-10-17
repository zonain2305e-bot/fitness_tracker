// controllers/nutritionController.js

const nutritionEntries = []; // In-memory storage for demo

// POST /api/nutrition
const addNutritionEntry = (req, res) => {
  const { meal, items } = req.body;

  if (!meal || !Array.isArray(items) || items.length === 0) {
    return res.status(400).json({ error: 'Meal and food items are required.' });
  }

  const newEntry = {
    id: nutritionEntries.length + 1,
    meal,
    items,
    createdAt: new Date().toISOString(),
  };

  nutritionEntries.push(newEntry);

  res.status(201).json({
    message: 'Nutrition entry added successfully.',
    entry: newEntry,
  });
};

// GET /api/nutrition
const getAllNutritionEntries = (req, res) => {
  res.json(nutritionEntries);
};

module.exports = {
  addNutritionEntry,
  getAllNutritionEntries,
};
