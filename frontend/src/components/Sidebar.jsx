import { Link, useLocation } from "react-router-dom";

export default function Sidebar() {
  const location = useLocation();

  return (
    <div className="sidebar">
      <h2 className="sidebar-title">⚡ Menu</h2>

      <Link
        to="/dashboard"
        className={
          location.pathname === "/dashboard"
            ? "active-link"
            : ""
        }
      >
        🏠 Dashboard
      </Link>

      <Link
        to="/tasks"
        className={
          location.pathname === "/tasks"
            ? "active-link"
            : ""
        }
      >
        📌 Tasks
      </Link>
    </div>
  );
}