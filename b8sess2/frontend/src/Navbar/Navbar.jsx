import React from "react";
import "./Navbar.css";
import { FaHome } from "react-icons/fa";
import { Link, useNavigate } from "react-router-dom";

export default function AuthNavbar() {
  const navigate = useNavigate();
  const token = localStorage.getItem("token");

  return (
    <nav className="auth-navbar">
      <div className="auth-navbar-logo">
        <FaHome className="home-icon" /> Collabify
      </div>

      <div className="auth-navbar-links">
        <Link to="/" className="auth-navbar-link">Home</Link>
        {token && <Link to="/dashboard" className="auth-navbar-link">Dashboard</Link>}
        {token && <Link to="/tasks" className="auth-navbar-link">Tasks</Link>}
        {token && <Link to="/feed" className="auth-navbar-link">Feed</Link>}
        {token && <Link to="/whiteboard" className="auth-navbar-link">Whiteboard</Link>}
      </div>

      <div className="auth-navbar-buttons">
        {!token && <Link to="/login" className="auth-navbar-btn">Login</Link>}
        {!token && <Link to="/register" className="auth-navbar-btn">Register</Link>}
        {token && (
          <button
            className="auth-navbar-btn"
            onClick={() => {
              localStorage.removeItem("token");
              navigate("/login");
            }}
          >
            Logout
          </button>
        )}
      </div>
    </nav>
  );
}
