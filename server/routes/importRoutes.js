const express = require("express");
const multer = require("multer");
const Transaction = require("../models/Transactions");
const { parseStatement } = require("../utils/parseStatement");
const router = express.Router();

// PDF disk par save nahi hoti, sirf memory mein rehti hai
const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 10 * 1024 * 1024 },
});

// PDF padho aur preview wapas bhejo (DB mein kuch save nahi)
router.post("/pdf", upload.single("file"), async (req, res) => {
  try {
    if (!req.file) return res.status(400).json({ error: "No file uploaded" });
    if (req.file.mimetype !== "application/pdf") {
      return res.status(400).json({ error: "Please upload a PDF" });
    }

    const { rows, check } = await parseStatement(req.file.buffer);
    if (rows.length === 0) {
      return res.status(422).json({ error: "No transactions found. Is this a Paytm statement PDF?" });
    }

    // kaun si rows pehle se DB mein hain, ye bhi bata do
    const refs = rows.map((r) => r.refNo).filter(Boolean);
    const existing = await Transaction.find({ userId: "demo", refNo: { $in: refs } }).select("refNo");
    const seen = new Set(existing.map((e) => e.refNo));

    res.json({
      check,
      rows: rows.map((r, i) => ({ id: i + 1, ...r, alreadyImported: seen.has(r.refNo) })),
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Could not read this PDF" });
  }
});

// Step 2: review ke baad confirm, ab DB mein save
router.post("/confirm", async (req, res) => {
  try {
    const rows = (req.body.rows || []).filter((r) => !r.alreadyImported);
    const docs = rows.map((r) => ({
      userId: "demo",
      type: r.type,
      amount: r.amount,
      description: r.description,
      category: r.category,
      date: new Date(r.date),
      refNo: r.refNo,
    }));

    let inserted = 0;
    try {
      const result = await Transaction.insertMany(docs, { ordered: false });
      inserted = result.length;
    } catch (err) {
      // duplicate (E11000) errors ignore, baaki rows save ho jaati hain
      if (err.writeErrors || err.insertedDocs) inserted = err.insertedDocs?.length || 0;
      else throw err;
    }

    res.json({ inserted, skipped: docs.length - inserted });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Could not save transactions" });
  }
});

module.exports = router;

// multer frontend se upload hui pdf ko receive karta hai.
// rows → PDF se nikle transactions.
// check → PDF ke summary totals aur parsed transactions ka comparison.
