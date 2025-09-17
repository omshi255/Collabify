import { useState, useContext } from "react";
import { AuthContext } from "../context/AuthContext.jsx";
import api from "../api/axios.jsx";
import "./auth.css";

export default function AuthPage() {
  const { login } = useContext(AuthContext);
  const [page, setPage] = useState("login"); // toggle login/register
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [loading, setLoading] = useState(false);

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (page === "register" && !form.name.trim()) {
      alert("Please enter your name to register");
      return;
    }

    try {
      setLoading(true);
      const endpoint = page === "login" ? "/auth/login" : "/auth/register";

      const res = await api.post(endpoint, form);

      if (!res.data.token) {
        alert("❌ No token returned from server");
        return;
      }

      login(res.data.user, res.data.token);
      alert(`✅ ${page === "login" ? "Login" : "Registration"} successful!`);
      setForm({ name: "", email: "", password: "" });
    } catch (err) {
      alert("❌ Error: " + (err.response?.data?.message || err.message));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="app-container">
      <nav className="navbar">
        <div className="logo">MyApp</div>
        <div className="nav-buttons">
          <button
            type="button"
            onClick={() => setPage("login")}
            className={page === "login" ? "active" : ""}
          >
            Login
          </button>
          <button
            type="button"
            onClick={() => setPage("register")}
            className={page === "register" ? "active" : ""}
          >
            Register
          </button>
        </div>
      </nav>

      <form onSubmit={handleSubmit} className="auth-form">
        <h2>{page === "login" ? "Login" : "Register"}</h2>

        {page === "register" && (
          <input
            name="name"
            placeholder="Name"
            value={form.name}
            onChange={handleChange}
            required
          />
        )}

        <input
          name="email"
          placeholder="Email"
          type="email"
          value={form.email}
          onChange={handleChange}
          required
        />

        <input
          type="password"
          name="password"
          placeholder="Password"
          value={form.password}
          onChange={handleChange}
          required
        />

        <button type="submit" disabled={loading}>
          {loading ? "Please wait..." : page === "login" ? "Login" : "Register"}
        </button>
      </form>
    </div>
  );
}
