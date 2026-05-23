import { useNavigate } from "react-router-dom";

export default function Home() {
  const navigate = useNavigate();

  return (
    <div className="home-page">
      <div className="home-overlay">
        <div className="home-content">
          <h1>🚀 Smart Task Manager</h1>

          <p>
            Organize your daily tasks, track progress,
            and improve productivity with a secure
            task management system.
          </p>

          <div className="home-buttons">
            <button
              className="login-btn"
              onClick={() => navigate("/login")}
            >
              Login
            </button>

            <button
              className="register-btn"
              onClick={() => navigate("/register")}
            >
              Register
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}