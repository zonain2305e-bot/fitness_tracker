const NewNutritionEntry = require("../models/NewNutritionEntry");

// ✅ Add new nutrition entry
exports.addNewNutritionEntry = async (req, res) => {
  try {
    const newEntry = new NewNutritionEntry(req.body);
    await newEntry.save();
    res.status(201).json({ message: "✅ New Nutrition Entry added successfully!" });
  } catch (error) {
    console.error("Error adding new nutrition entry:", error);
    res.status(500).json({ message: "❌ Failed to add new nutrition entry", error });
  }
};

// ✅ Get all new nutrition entries
exports.getAllNewNutritionEntries = async (req, res) => {
  try {
    const entries = await NewNutritionEntry.find();
    res.status(200).json(entries);
  } catch (error) {
    console.error("Error fetching new nutrition entries:", error);
    res.status(500).json({ message: "❌ Failed to fetch new nutrition entries", error });
  }
};

// ✅ Get new nutrition entry by date
exports.getNewNutritionEntryByDate = async (req, res) => {
  try {
    const { date } = req.params;
    const entry = await NewNutritionEntry.findOne({ date });

    if (!entry) {
      return res.status(404).json({ message: "No new nutrition entry found for this date" });
    }

    res.status(200).json(entry);
  } catch (error) {
    console.error("Error fetching new nutrition entry by date:", error);
    res.status(500).json({ message: "❌ Failed to fetch new nutrition entry by date", error });
  }
};
