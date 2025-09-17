
import { useState, useContext } from "react";
import { useNavigate , Link } from "react-router-dom"; // ✅ for redirect
import api from "../api/axios.jsx";
import { AuthContext } from "../context/AuthContext.jsx";

export default function Register() {
  const { login } = useContext(AuthContext);
  const navigate = useNavigate(); // ✅ navigate function for routing
  const [form, setForm] = useState({ name: "", email: "", password: "" });

  // Handle input changes
  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  // Handle form submit
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      // Call backend API to register
      const res = await api.post("/auth/register", form);

      // Log in the user
      login(res.data.user, res.data.token);

      alert("✅ Registration successful!");

      // Redirect to dashboard
      navigate("/dashboard");
    } catch (err) {
      // Handle errors
      alert("❌ Error: " + err.response?.data?.message || err.message);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="auth-form">
      <h2>Register</h2>
      <input
        name="name"
        placeholder="Name"
        value={form.name}
        onChange={handleChange}
      />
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
      <button type="submit">Register</button>
      <br /><br />
      <p>
  Already have an Account?{" "}
  <Link to="/login">
    <b>Login</b>
  </Link>
</p>
    </form>
  );
}
