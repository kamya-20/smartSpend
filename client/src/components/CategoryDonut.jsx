import { PieChart, Pie, ResponsiveContainer } from "recharts";

export default function CategoryDonut({ data, total }) {
  const chartData = data.map((d) => ({ ...d, fill: d.color }));

  return (
    <section className="card">
      <h2 className="card-title">Spending by category</h2>
      <div className="donut-row">
        <div className="donut-wrap">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie data={chartData} dataKey="value" nameKey="name" innerRadius={62} outerRadius={88} paddingAngle={2} stroke="none" />
            </PieChart>
          </ResponsiveContainer>

          <div className="donut-center">
            <span>Total</span>
            <strong>₹{total.toLocaleString("en-IN")}</strong>
          </div>
        </div>

        <ul className="legend">
          {data.map((d) => (
            <li key={d.name}>
              <span className="swatch" style={{ background: d.color }} />
              <span className="legend-name">{d.name}</span>
              <strong>₹{d.value.toLocaleString("en-IN")}</strong>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
