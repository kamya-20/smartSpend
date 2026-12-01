import { Link } from "react-router-dom";

export default function EmptyState() {
  return (
    <section className="empty">
      <div className="empty-art" aria-hidden="true">
        <svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
          <path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z" />
          <path d="M14 3v5h5" />
          <path d="M9 13h6M9 17h4" />
        </svg>
      </div>
      <h2 className="empty-title">Your dashboard is waiting</h2>
      <p className="empty-sub">Upload your Paytm statement and we'll sort every payment into categories, then show you where your money went.</p>
      <Link to="/add" className="btn-primary">
        Upload statement
      </Link>

      <ol className="empty-steps">
        <li>
          <span>1</span>Drop your PDF
        </li>
        <li>
          <span>2</span>Review the categories
        </li>
        <li>
          <span>3</span>See your dashboard
        </li>
      </ol>
    </section>
  );
}
