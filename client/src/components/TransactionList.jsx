const chips = {
  Food: { bg: "#FFEDD5", fg: "#9A3412" },
  Transport: { bg: "#CCFBF1", fg: "#115E59" },
  Shopping: { bg: "#E0E7FF", fg: "#3730A3" },
  Bills: { bg: "#E7E5E4", fg: "#44403C" },
  Income: { bg: "#E1EFE8", fg: "#0F766E" },
  Transfers: { bg: "#EDE8DF", fg: "#5C5348" },
  Healthcare: { bg: "#F8E1DE", fg: "#8E2A20" },
  Household: { bg: "#F1E6D8", fg: "#6B4A25" },
  Education: { bg: "#ECF0DA", fg: "#4F5E22" },
  "Personal care": { bg: "#F3E4EA", fg: "#7A4457" },
};

export default function TransactionList({ items }) {
  return (
    <section className="card">
      <h2 className="card-title">Recent transactions</h2>
      <ul className="txn-list">
        {items.map((t) => {
          const c = chips[t.category] || chips.Bills;
          return (
            <li key={t.id} className="txn">
              <span className="txn-date">{t.date}</span>
              <span className="txn-name">{t.name}</span>
              <span className="chip" style={{ background: c.bg, color: c.fg }}>
                {t.category}
              </span>
              <span className="txn-amt" style={{ color: t.type === "income" ? "var(--accent)" : undefined }}>
                {t.type === "income" ? "+" : "−"}₹{t.amount.toLocaleString("en-IN")}
              </span>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
