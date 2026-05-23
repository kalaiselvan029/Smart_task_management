import { Link, useLocation, useNavigate } from "react-router-dom";

export default function Navbar() {
  const navigate = useNavigate();
  const location = useLocation();

  const user = JSON.parse(localStorage.getItem("user"));

  const logout = () => {
    localStorage.removeItem("user");
    navigate("/login");
  };

  // Hide navbar in login/register pages
  if (
    location.pathname === "/login" ||
    location.pathname === "/register"
  ) {
    return null;
  }

  return (
    <nav className="navbar">
      <div className="logo">
        <h2>🚀 Smart Task</h2>
      </div>

      {user && (
        <div className="nav-links">
          <Link to="/dashboard">Dashboard</Link>

          <Link to="/tasks">Tasks</Link>

          <button className="logout-btn" onClick={logout}>
            Logout
          </button>
        </div>
      )}
    </nav>
  );
}