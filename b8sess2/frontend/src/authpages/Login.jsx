
import { useState, useContext } from "react";
import { useNavigate , Link } from "react-router-dom";
import api from "../api/axios.jsx";
import { AuthContext } from "../context/AuthContext.jsx";
import './Login.css';
export default function Login() {
  const { login } = useContext(AuthContext);
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: "", password: "" });

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
  e.preventDefault();
  try {
    const res = await api.post("/auth/login", form);

    // ✅ Save token + username
    localStorage.setItem("token", res.data.token);
    localStorage.setItem("username", res.data.user.name);

    // (optional if you still want to use context)
    login(res.data.user, res.data.token);

    navigate("/dashboard");
  } catch (err) {
    alert("❌ Error: " + (err.response?.data?.message || err.message));
  }
};

  return (
    <form onSubmit={handleSubmit} className="auth-form">
      <h2>Login</h2>
      <input
        name="email"
        placeholder="Email"
        value={form.email}
        onChange={handleChange}
      />
      <input
        type="password"
        name="password"
        placeholder="Password"
        value={form.password}
        onChange={handleChange}
      />
      <button type="submit">Login</button>
      <br />
      <br />
      
      
<p>
don't have account Create Account?{" "}
  <Link to="/register">
    <b>Register</b>
  </Link>
</p>
    </form>
  );
}
