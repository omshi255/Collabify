import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import { AuthProvider, useAuth } from "./context/AuthContext.jsx";
import Register from "./authpages/Register.jsx";
import Login from "./authpages/Login.jsx";
import Dashboard from "./authpages/Dashboard.jsx";
import Navbar from "./Navbar/Navbar.jsx";
import "@fortawesome/fontawesome-free/css/all.min.css";
import HomePage from "../src/Homepage.jsx"
import Footer from "../src/Footer.jsx"
// ProtectedRoute component to restrict access to dashboard
function ProtectedRoute({ children }) {
  const { user } = useAuth(); // get logged-in user from context
  if (!user) return <Navigate to="/login" />; // redirect if not logged in
  return children;
}

function App() {
  return (
    <AuthProvider>
      <Router>
      <Navbar/>
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route
            path="/dashboard"
            element={
              <ProtectedRoute>
                <Dashboard />
              </ProtectedRoute>
            }
          />
          {/* Redirect any unknown route to login */}
          <Route path="*" element={<HomePage />} />
        </Routes>
        <Footer/>

      </Router>
    </AuthProvider>
  );
}

export default App;
