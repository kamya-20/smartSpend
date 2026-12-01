const express = require("express");
const Transaction = require("../models/Transactions");

const router = express.Router();

// is user ki saari transactions delete
router.delete("/", async (req, res) => {
  try {
    const result = await Transaction.deleteMany({ userId: "demo" });
    res.json({ deleted: result.deletedCount });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Could not reset data" });
  }
});

module.exports = router;
