// AuthNavbar.jsx
import React from "react";
import "./Navbar.css"; // separate CSS file
import { FaHome } from "react-icons/fa";
import { Link } from "react-router-dom";

export default function AuthNavbar({ page, setPage }) {
  const token = true;
  return (
    <nav className="auth-navbar">
      <div className="auth-navbar-logo">
        <FaHome className="home-icon" /> Collabify
      </div>
      <div className="auth-navbar-links">
        <Link to="/" className="auth-navbar-link">
          Home
        </Link>
        {token && (
          <Link
            to="http://localhost:6546/dashboard"
            className="auth-navbar-link"
          >
            Dashboard
          </Link>
        )}
        {token && (
          <Link to="http://localhost:8000/tasks" className="auth-navbar-link">
            Tasks
          </Link>
        )}
        {token && (
          <Link to="http://localhost:8000/feed" className="auth-navbar-link">
            Feed
          </Link>
        )}
        {token && (
          <Link
            to="http://localhost:8000/whiteboard"
            className="auth-navbar-link"
          >
            whiteboard
          </Link>
        )}
      </div>
      <div className="auth-navbar-buttons">
        {!token && (
          <button
            className={
              page === "login" ? "auth-navbar-btn active" : "auth-navbar-btn"
            }
            onClick={() => setPage("/login")}
          >
            Login
          </button>
        )}
        {!token && (
          <button
            className={
              page === "register" ? "auth-navbar-btn active" : "auth-navbar-btn"
            }
            onClick={() => setPage("/register")}
          >
            Register
          </button>
        )}
        {token && (
          <button
            className={
              page === "register" ? "auth-navbar-btn active" : "auth-navbar-btn"
            }
            onClick={() =>
              alert("Please use the Logout button on the Dashboard")
            }
          >
            Logout
          </button>
        )}
      </div>
    </nav>
  );
}
