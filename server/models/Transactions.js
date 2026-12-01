const mongoose = require("mongoose");

const transactionSchema = new mongoose.Schema(
  {
    userId: { type: String, default: "demo" },
    type: { type: String, enum: ["expense", "income"], required: true },
    amount: { type: Number, required: true },
    description: { type: String, required: true, trim: true },
    category: { type: String, default: "Other" },
    date: { type: Date, required: true },
    refNo: { type: String }, // UPI ref number, sirf duplicate rokne ke liye
  },
  { timestamps: true },
);

// same user ki same refNo dobara save nahi hogi (manual entries ke refNo nahi hota, wo skip)
transactionSchema.index({ userId: 1, refNo: 1 }, { unique: true, partialFilterExpression: { refNo: { $type: "string", $gt: "" } } });

module.exports = mongoose.model("Transaction", transactionSchema);
