import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Sidebar from "../components/Sidebar";
import axios from "axios";

export default function Dashboard() {
  const navigate = useNavigate();

  const storedUser = JSON.parse(localStorage.getItem("user") || "{}");

  const [stats, setStats] = useState({
    total: 0,
    pending: 0,
    completed: 0,
  });

  useEffect(() => {
    if (!storedUser?.token) {
      navigate("/login");
      return;
    }

    fetchStats();
  }, []);

  // FETCH DASHBOARD STATS
  const fetchStats = async () => {
    try {
      const res = await axios.get(
        `http://localhost:5000/api/tasks/stats/${storedUser.user.id}`,
        {
          headers: {
            Authorization: `Bearer ${storedUser.token}`,
          },
        }
      );

      setStats(res.data);
    } catch (err) {
      console.log("STATS ERROR:", err);
    }
  };

  return (
    <div className="main-layout">
      <Sidebar />

      <div className="dashboard">
        <h1>Welcome, {storedUser?.user?.name} 👋</h1>

        <div className="stats-container">
          <div className="stat-card">
            <h2>{stats.total}</h2>
            <p>Total Tasks</p>
          </div>

          <div className="stat-card pending">
            <h2>{stats.pending}</h2>
            <p>Pending Tasks</p>
          </div>

          <div className="stat-card completed">
            <h2>{stats.completed}</h2>
            <p>Completed Tasks</p>
          </div>
        </div>

        <div className="dashboard-actions">
          <button className="task-btn" onClick={() => navigate("/tasks")}>
            📌 Manage Tasks
          </button>
        </div>
      </div>
    </div>
  );
}