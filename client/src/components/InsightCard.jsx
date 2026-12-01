export default function InsightCard({ text }) {
  return (
    <section className="insight">
      <div className="insight-icon" aria-hidden="true">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z" />
        </svg>
      </div>
      <div>
        <h2 className="insight-label">AI insight</h2>
        <p className="insight-text">{text}</p>
        <p className="insight-note">Written from your October totals.</p>
      </div>
    </section>
  );
}
