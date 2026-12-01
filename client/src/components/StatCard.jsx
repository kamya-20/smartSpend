export default function StatCard({ label, value, sub, valueColor, icon, variant }) {
  return (
    <div className={variant === "hero" ? "stat-card hero" : "stat-card"}>
      <div className="stat-top">
        <span className="stat-label">{label}</span>
        {icon && <span className="stat-icon">{icon}</span>}
      </div>
      <div className="stat-value" style={{ color: valueColor }}>
        {value}
      </div>
      <div className="stat-sub">{sub}</div>
    </div>
  );
}
