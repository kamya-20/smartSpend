import { NavLink } from "react-router-dom";
import { resetData } from "../api/dashboardApi";

const Svg = ({ children }) => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    {children}
  </svg>
);

const onReset = async () => {
  if (!window.confirm("Delete all imported transactions? This can't be undone.")) return;
  await resetData();
  window.location.href = "/";
};

export default function Sidebar() {
  return (
    <nav className="sidebar" aria-label="Main">
      <div className="logo">
        <div className="logo-mark">₹</div>
        SmartSpend
      </div>

      <div className="nav-group">
        <div className="nav-label">Menu</div>
        <NavLink to="/" end className="nav-link">
          <Svg>
            <rect x="4" y="4" width="6" height="6" rx="1.5" />
            <rect x="14" y="4" width="6" height="6" rx="1.5" />
            <rect x="4" y="14" width="6" height="6" rx="1.5" />
            <rect x="14" y="14" width="6" height="6" rx="1.5" />
          </Svg>
          Dashboard
        </NavLink>
        <NavLink to="/add" className="nav-link">
          <Svg>
            <circle cx="12" cy="12" r="8.5" />
            <path d="M12 8v8M8 12h8" />
          </Svg>
          Add transactions
        </NavLink>
      </div>

      <div className="sidebar-note">
        <strong>Your data stays yours</strong>
        Statements are read on computer and the PDF is never stored.
      </div>
      <button type="button" className="reset-btn" onClick={onReset}>
        Reset data
      </button>
    </nav>
  );
}
