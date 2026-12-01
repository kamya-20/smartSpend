import { BarChart, Bar, XAxis, Rectangle, LabelList, ResponsiveContainer } from "recharts";

export default function MonthlyBars({ data }) {
  const chartData = data.map((d, i) => ({
    ...d,
    fill: i === data.length - 1 ? "#0F766E" : "#DCCFB8",
  }));

  return (
    <section className="card">
      <h2 className="card-title">Monthly spending</h2>
      <div className="bars-wrap">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={chartData} margin={{ top: 20, right: 0, left: 0, bottom: 0 }}>
            <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fontSize: 13, fill: "#57534e" }} />
            <Bar dataKey="total" shape={(props) => <Rectangle {...props} fill={props.payload.fill} radius={[6, 6, 0, 0]} />}>
              <LabelList dataKey="total" position="top" formatter={(v) => v.toLocaleString("en-IN")} style={{ fontSize: 13, fill: "#57534e" }} />
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
    </section>
  );
}
