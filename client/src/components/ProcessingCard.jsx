const STAGES = [
  { at: 0, label: "Reading your statement" },
  { at: 30, label: "Spotting transactions" },
  { at: 60, label: "Sorting into categories" },
  { at: 85, label: "Almost there" },
];

export default function ProcessingCard({ fileName, progress }) {
  const current = [...STAGES].reverse().find((s) => progress >= s.at);

  return (
    <div className="processing">
      <div className="coin" aria-hidden="true">
        ₹
      </div>
      <h3 className="processing-title">{current.label}…</h3>
      <p className="processing-sub">{fileName}</p>

      <div className="progress-track" role="progressbar" aria-valuenow={progress} aria-valuemin={0} aria-valuemax={100} aria-label="Processing statement">
        <div className="progress-fill" style={{ width: `${progress}%` }} />
      </div>
      <div className="progress-pct">{progress}%</div>

      <ul className="stage-list">
        {STAGES.map((s) => {
          const done = progress >= s.at + 25 || progress === 100;
          const active = s === current && !done;
          return (
            <li key={s.label} className={done ? "stage done" : active ? "stage active" : "stage"}>
              <span className="stage-dot">{done ? "✓" : ""}</span>
              {s.label}
            </li>
          );
        })}
      </ul>
    </div>
  );
}
