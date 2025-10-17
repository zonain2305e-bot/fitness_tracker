const express = require("express");
const router = express.Router();
const FitnessRecord = require("../models/FitnessRecord");

router.post("/", async (req, res) => {
  try {
    const { records } = req.body;
    if (!records || !Array.isArray(records) || records.length === 0) {
      return res.status(400).json({ error: "Invalid or empty records array" });
    }

    const insertedRecords = await FitnessRecord.insertMany(records);
    res.status(200).json({ message: "Records inserted successfully", data: insertedRecords });
  } catch (error) {
    res.status(500).json({ error: "Failed to insert records", details: error.message });
  }
});

module.exports = router;
