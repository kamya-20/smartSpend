const express = require("express");
const Transaction = require("../models/Transactions");
const { buildDashboard } = require("../utils/buildDashboard");

const router = express.Router();

router.get("/", async (req, res) => {
  try {
    const txns = await Transaction.find({ userId: "demo" }).lean();
    res.json(buildDashboard(txns, req.query.month));
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Could not load dashboard" });
  }
});

module.exports = router;
