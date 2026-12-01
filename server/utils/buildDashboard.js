const CATEGORY_COLORS = {
  Food: "#D9622B",
  Groceries: "#6D5BD0",
  Transport: "#1FA58A",
  Shopping: "#C2417A",
  Bills: "#BDB2A0",
  Entertainment: "#E0A53B",
  Transfers: "#9A9184",
  Other: "#CFC5B4",
  Healthcare: "#C0392B",
  Household: "#A0764A",
  Education: "#7A8F3A",
  "Personal care": "#B8738A",
};

// default budgets (abhi hardcoded, baad mein editable bana sakte hain)
const BUDGETS = { Groceries: 4000, Food: 1500, Transport: 1000, Shopping: 1000 };

const MONTHS_SHORT = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const MONTHS_FULL = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

const round2 = (n) => Math.round(n * 100) / 100;
const fmt = (n) => `₹${Math.round(n).toLocaleString("en-IN")}`;
const monthKey = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}`;
const monthIdx = (key) => Number(key.slice(5)) - 1;

function buildDashboard(txns, month) {
  const rows = txns.map((t, i) => ({
    id: String(t._id ?? t.id ?? i),
    date: new Date(t.date),
    description: t.description,
    amount: t.amount,
    type: t.type,
    category: t.category,
  }));

  const expenses = rows.filter((r) => r.type === "expense");
  if (expenses.length === 0) return { hasData: false };

  // mahine ke hisaab se total
  const byMonth = {};
  for (const e of expenses) {
    const k = monthKey(e.date);
    byMonth[k] = (byMonth[k] || 0) + e.amount;
  }
  const keys = Object.keys(byMonth).sort();
  const curKey = month && byMonth[month] ? month : keys[keys.length - 1];
  const prevKey = keys[keys.indexOf(curKey) - 1];

  // sabse naye mahine ki category-wise spending
  const byCat = {};
  for (const e of expenses) {
    if (monthKey(e.date) === curKey) byCat[e.category] = (byCat[e.category] || 0) + e.amount;
  }
  const categoryData = Object.entries(byCat)
    .map(([name, value]) => ({ name, value: round2(value), color: CATEGORY_COLORS[name] || CATEGORY_COLORS.Other }))
    .sort((a, b) => b.value - a.value);

  // pichhla mahina adhoora hai agar uska pehla transaction 7 tareekh ke baad ka hai
  const prevDays = prevKey ? expenses.filter((e) => monthKey(e.date) === prevKey).map((e) => e.date.getDate()) : [];
  const prevPartial = prevDays.length > 0 && Math.min(...prevDays) > 7;

  const total = round2(byMonth[curKey]);
  const prevTotal = prevKey ? round2(byMonth[prevKey]) : null;
  const change = prevTotal ? Math.round(((total - prevTotal) / prevTotal) * 100) : null;
  const top = categoryData[0];
  const topPct = Math.round((top.value / total) * 100);

  const budgets = Object.entries(BUDGETS).map(([name, limit]) => ({
    name,
    limit,
    spent: round2(byCat[name] || 0),
  }));
  const budgetTotal = budgets.reduce((s, b) => s + b.limit, 0);
  const budgetSpent = round2(budgets.reduce((s, b) => s + b.spent, 0));

  const monthlyData = keys.slice(-4).map((k) => ({ month: MONTHS_SHORT[monthIdx(k)], total: round2(byMonth[k]) }));

  const transactions = [...rows]
    .sort((a, b) => b.date - a.date)
    .slice(0, 7)
    .map((r) => ({
      id: r.id,
      date: `${r.date.getDate()} ${MONTHS_SHORT[r.date.getMonth()]}`,
      name: r.description,
      category: r.type === "income" ? "Income" : r.category,
      amount: r.amount,
      type: r.type,
    }));

  const monthName = MONTHS_FULL[monthIdx(curKey)];
  const prevLabel = prevKey ? MONTHS_SHORT[monthIdx(prevKey)] : null;

  // abhi simple calculated sentence, Phase 5 mein AI isko replace karega
  let insightText = `${top.name} is your biggest spend in ${monthName} at ${topPct}% (${fmt(top.value)}).`;
  if (change !== null) {
    insightText += prevPartial ? ` ${prevLabel} only has part of the month in your statement, so a full comparison isn't fair yet.` : ` Overall you spent ${Math.abs(change)}% ${change >= 0 ? "more" : "less"} than ${prevLabel}.`;
  }
  const over = budgets.filter((b) => b.spent > b.limit).map((b) => b.name);
  if (over.length) insightText += ` You're over budget on ${over.join(" and ")}.`;

  return {
    hasData: true,
    periodLabel: `${monthName} ${curKey.slice(0, 4)}`,
    months: keys.map((k) => ({ key: k, label: `${MONTHS_SHORT[monthIdx(k)]} ${k.slice(0, 4)}` })),
    selected: curKey,
    stats: { total, prevTotal, prevLabel, prevPartial, change, topName: top.name, topValue: top.value, topPct, budgetTotal, budgetSpent },
    categoryData,
    monthlyData,
    budgets,
    transactions,
    insightText,
  };
}

module.exports = { buildDashboard };
