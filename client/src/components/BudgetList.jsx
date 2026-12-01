export default function BudgetList({ budgets }) {
  const fmt = (n) => `₹${n.toLocaleString("en-IN")}`;
  return (
    <section className="card">
      <h2 className="card-title">Category budgets</h2>
      <div className="budget-list">
        {budgets.map((b) => {
          const pct = Math.min(100, (b.spent / b.limit) * 100);
          const over = b.spent > b.limit;
          const color = over ? "#B91C1C" : pct >= 80 ? "#B45309" : "#0F766E";
          const status = over ? `${fmt(b.spent - b.limit)} over` : `${fmt(b.limit - b.spent)} left`;
          return (
            <div key={b.name}>
              <div className="budget-top">
                <span>{b.name}</span>
                <span style={{ color }}>{status}</span>
              </div>
              <div className="track">
                <div className="fill" style={{ width: `${pct}%`, background: color }} />
              </div>
              <div className="budget-sub">
                {fmt(b.spent)} of {fmt(b.limit)}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
