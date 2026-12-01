import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import StatCard from "../components/StatCard";
import CategoryDonut from "../components/CategoryDonut";
import MonthlyBars from "../components/MonthlyBars";
import InsightCard from "../components/InsightCard";
import BudgetList from "../components/BudgetList";
import TransactionList from "../components/TransactionList";
import EmptyState from "../components/EmptyState";
import { fetchDashboard } from "../api/dashboardApi";

const ico = (children) => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    {children}
  </svg>
);
const WalletIcon = ico(
  <>
    <rect x="3" y="6" width="18" height="13" rx="3" />
    <path d="M3 10h18M16 14.5h2" />
  </>,
);
const TrendIcon = ico(
  <>
    <path d="M4 16l5-5 4 4 7-8" />
    <path d="M15 7h5v5" />
  </>,
);
const GridIcon = ico(
  <>
    <rect x="4" y="4" width="6" height="6" rx="1.5" />
    <rect x="14" y="4" width="6" height="6" rx="1.5" />
    <rect x="4" y="14" width="6" height="6" rx="1.5" />
    <rect x="14" y="14" width="6" height="6" rx="1.5" />
  </>,
);
const TargetIcon = ico(
  <>
    <circle cx="12" cy="12" r="8" />
    <circle cx="12" cy="12" r="3.5" />
  </>,
);

const fmt = (n) => `₹${Math.round(n).toLocaleString("en-IN")}`;

export default function Dashboard() {
  const [data, setData] = useState(null);
  const [error, setError] = useState(false);
  const [month, setMonth] = useState("");

  useEffect(() => {
    fetchDashboard(month)
      .then(setData)
      .catch(() => setError(true));
  }, [month]);

  if (error) return <p>Couldn't reach the server. Is it running?</p>;
  if (!data) return <p>Loading…</p>;

  if (!data.hasData) {
    return (
      <div>
        <h1>Dashboard</h1>
        <EmptyState />
      </div>
    );
  }

  const { stats, categoryData, monthlyData, budgets, transactions, insightText, periodLabel } = data;
  const left = stats.budgetTotal - stats.budgetSpent;

  return (
    <div>
      <div className="page-head">
        <div>
          <h1>Dashboard</h1>
          <p className="page-sub">{periodLabel}</p>
        </div>
        <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
          <select className="select-sm" aria-label="Choose month" value={data.selected} onChange={(e) => setMonth(e.target.value)}>
            {data.months.map((m) => (
              <option key={m.key} value={m.key}>
                {m.label}
              </option>
            ))}
          </select>
          <Link to="/add" className="btn-primary">
            + Add expense
          </Link>
        </div>
      </div>

      <div className="stats">
        <StatCard variant="hero" icon={WalletIcon} label="Total spent" value={fmt(stats.total)} sub="This month" />
        {stats.prevTotal !== null ? (
          stats.prevPartial ? (
            <StatCard icon={TrendIcon} label={`${stats.prevLabel} so far`} value={fmt(stats.prevTotal)} sub="Only part of the month is in your statement" />
          ) : (
            <StatCard
              icon={TrendIcon}
              label={`Vs ${stats.prevLabel}`}
              value={`${stats.change >= 0 ? "+" : ""}${stats.change}%`}
              sub={`${fmt(Math.abs(stats.total - stats.prevTotal))} ${stats.total >= stats.prevTotal ? "more" : "less"} than ${fmt(stats.prevTotal)}`}
              valueColor={stats.change > 0 ? "var(--danger)" : "var(--accent)"}
            />
          )
        ) : (
          <StatCard icon={TrendIcon} label="Vs last month" value="—" sub="No earlier month yet" />
        )}
        <StatCard icon={GridIcon} label="Top category" value={stats.topName} sub={`${fmt(stats.topValue)}, ${stats.topPct}% of spend`} />
        <StatCard icon={TargetIcon} label="Budget left" value={fmt(Math.abs(left))} sub={left >= 0 ? `of ${fmt(stats.budgetTotal)} budgeted` : "over your budgets"} valueColor={left < 0 ? "var(--danger)" : undefined} />
      </div>

      <div className="row">
        <CategoryDonut data={categoryData} total={stats.total} />
        <MonthlyBars data={monthlyData} />
      </div>

      <InsightCard text={insightText} />

      <div className="row">
        <BudgetList budgets={budgets} />
        <TransactionList items={transactions} />
      </div>
    </div>
  );
}
