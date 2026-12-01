const CATEGORIES = ["Food", "Groceries", "Transport", "Shopping", "Bills", "Entertainment", "Healthcare", "Household", "Education", "Personal care", "Transfers", "Other"];
const fmt = (n) => `₹${n.toLocaleString("en-IN")}`;
const day = (d) => new Date(d).toLocaleDateString("en-IN", { day: "numeric", month: "short" });

export default function ReviewTable({ rows, check, onCategory, onRemove, onConfirm, onCancel, saving }) {
  const fresh = rows.filter((r) => !r.alreadyImported);
  const spent = fresh.filter((r) => r.type === "expense").reduce((s, r) => s + r.amount, 0);
  const received = fresh.filter((r) => r.type === "income").reduce((s, r) => s + r.amount, 0);
  const added = rows.length - fresh.length;
  const unsorted = fresh.filter((r) => r.category === "Other").length;

  return (
    <div>
      <h3 className="review-title">We found {rows.length} transactions</h3>
      <p className="review-sub">
        {fmt(spent)} spent, {fmt(received)} received.
        {added > 0 && ` ${added} already added before.`}
        {unsorted > 0 && ` ${unsorted} need a category.`}
        {check?.ok && " Totals match your statement."}
      </p>

      <ul className="review-list">
        {rows.map((r) => (
          <li key={r.id} className={r.alreadyImported ? "review-row added" : r.category === "Other" ? "review-row needs-attention" : "review-row"}>
            <span className="review-date">{day(r.date)}</span>
            <span className="review-name">{r.description}</span>
            {r.alreadyImported ? (
              <span className="chip chip-added">Already added</span>
            ) : r.type === "income" ? (
              <span className="chip chip-income">Income</span>
            ) : (
              <select className="select-sm" aria-label={`Category for ${r.description}`} value={r.category} onChange={(e) => onCategory(r.id, e.target.value)}>
                {CATEGORIES.map((c) => (
                  <option key={c}>{c}</option>
                ))}
              </select>
            )}
            <span className={r.type === "income" ? "review-amt income" : "review-amt"}>
              {r.type === "income" ? "+" : "−"}
              {fmt(r.amount)}
            </span>
            <button type="button" className="icon-btn" aria-label={`Remove ${r.description}`} onClick={() => onRemove(r.id)}>
              ×
            </button>
          </li>
        ))}
      </ul>

      <div className="actions">
        <button type="button" className="btn-secondary" onClick={onCancel}>
          Cancel
        </button>
        <button type="button" className="btn-primary" onClick={onConfirm}>
          {saving ? "Saving…" : fresh.length > 0 ? `Import ${fresh.length} new` : "Nothing new to import"}
        </button>
      </div>
    </div>
  );
}
