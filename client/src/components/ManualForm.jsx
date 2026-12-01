import { useState } from "react";

const CATEGORIES = ["Food", "Groceries", "Transport", "Shopping", "Bills", "Entertainment", "Healthcare", "Household", "Education", "Personal care", "Transfers", "Other"];

export default function ManualForm() {
  const [type, setType] = useState("expense");
  const [saved, setSaved] = useState(false);

  const submit = (e) => {
    e.preventDefault();
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
    e.target.reset();
  };

  return (
    <form className="form" onSubmit={submit}>
      <div className="toggle">
        <button type="button" className={type === "expense" ? "on" : ""} onClick={() => setType("expense")}>
          Expense
        </button>
        <button type="button" className={type === "income" ? "on" : ""} onClick={() => setType("income")}>
          Income
        </button>
      </div>

      <label className="field">
        <span>Amount in ₹</span>
        <input type="number" min="0" placeholder="420" required />
      </label>
      <label className="field">
        <span>Description</span>
        <input type="text" placeholder="Swiggy order" required />
      </label>
      <label className="field">
        <span>Date</span>
        <input type="date" required />
      </label>
      {type === "expense" && (
        <label className="field">
          <span>Category</span>
          <select defaultValue="Food">
            {CATEGORIES.map((c) => (
              <option key={c}>{c}</option>
            ))}
          </select>
        </label>
      )}

      <button type="submit" className="btn-primary btn-block">
        Save {type}
      </button>
      {saved && <p className="saved-text">Saved</p>}
    </form>
  );
}
