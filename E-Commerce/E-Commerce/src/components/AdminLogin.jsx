// src/pages/admin/AdminLogin.jsx
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const adminLoginStyles = `
@import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap');

* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  font-family: 'Inter', sans-serif;
}

/* Background */
.admin-login-container {
  min-height: 100vh;
  background: linear-gradient(to bottom right, #f9fafb, #eef2ff);
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 1rem;
}

/* Login Card */
.admin-card {
  width: 100%;
  max-width: 420px;
  background: rgba(255,255,255,0.8);
  backdrop-filter: blur(12px);
  padding: 2.5rem;
  border-radius: 1.5rem;
  box-shadow: 0 10px 25px rgba(0,0,0,0.1);
  animation: fadeIn 0.5s ease;
}

@keyframes fadeIn {
  from { opacity: 0; transform: translateY(10px); }
  to { opacity: 1; transform: translateY(0); }
}

.admin-title {
  font-size: 2rem;
  font-weight: 700;
  color: #1f2937;
  text-align: center;
  margin-bottom: 1.5rem;
}

/* Input Fields */
.admin-input {
  width: 100%;
  padding: 0.85rem 1rem;
  margin-bottom: 1.2rem;
  border-radius: 0.75rem;
  border: 1px solid #d1d5db;
  font-size: 1rem;
  transition: all 0.2s;
  background: #f9fafb;
}

.admin-input:focus {
  border-color: #4f46e5;
  box-shadow: 0 0 0 3px rgba(79,70,229,0.3);
  background: white;
  outline: none;
}

/* Login Button */
.admin-btn {
  width: 100%;
  padding: 0.9rem;
  background: #4f46e5;
  color: white;
  border: none;
  font-size: 1.1rem;
  font-weight: 600;
  border-radius: 9999px;
  cursor: pointer;
  transition: all 0.2s;
}

.admin-btn:hover {
  background: #4338ca;
  transform: translateY(-2px);
}

.admin-btn:active {
  transform: translateY(0);
}

/* Error */
.admin-error {
  background: #fee2e2;
  color: #b91c1c;
  padding: 0.75rem;
  border-radius: 0.5rem;
  font-size: 0.875rem;
  margin-bottom: 1rem;
  text-align: center;
}

/* Small bottom text */
.admin-note {
  text-align: center;
  font-size: 0.85rem;
  margin-top: 1rem;
  color: #6b7280;
}
`;

const AdminLogin = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errorMessage, setErrorMessage] = useState("");

  const handleLogin = (e) => {
    e.preventDefault();

    if (email === "barath@gocart.com" && password === "barath123") {
      localStorage.setItem("adminToken", "admin_logged_in");
      navigate("/admin/dashboard");
    } else {
      setErrorMessage("Invalid Admin Credentials");
    }
  };

  return (
    <>
      <style>{adminLoginStyles}</style>

      <div className="admin-login-container">
        <div className="admin-card">
          <h2 className="admin-title">Admin Login</h2>

          {errorMessage && <div className="admin-error">{errorMessage}</div>}

          <form onSubmit={handleLogin}>
            <input
              type="email"
              placeholder="Admin Email"
              className="admin-input"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />

            <input
              type="password"
              placeholder="Admin Password"
              className="admin-input"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />

            <button type="submit" className="admin-btn">
              Login
            </button>
          </form>

          <p className="admin-note">Authorized personnel only</p>
        </div>
      </div>
    </>
  );
};

export default AdminLogin;
