import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";

import { login } from "../services/api";

export default function Login() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const [error, setError] = useState("");

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleLogin = async (e) => {
    e.preventDefault();

    setError("");

    try {
      const res = await login(formData);

      localStorage.setItem(
        "user",
        JSON.stringify(res.data)
      );

      navigate("/dashboard");
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Login Failed"
      );
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-card">
        <h1>🔐 Login</h1>

        <form onSubmit={handleLogin}>
          <input
            type="email"
            name="email"
            placeholder="Enter Email"
            value={formData.email}
            onChange={handleChange}
            required
          />

          <input
            type="password"
            name="password"
            placeholder="Enter Password"
            value={formData.password}
            onChange={handleChange}
            required
          />

          {error && (
            <p className="error-text">{error}</p>
          )}

          <button type="submit">
            Login
          </button>
        </form>

        <p className="auth-link">
          Don't have an account?
          <Link to="/register">
            Register
          </Link>
        </p>
      </div>
    </div>
  );
}