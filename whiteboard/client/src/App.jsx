import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import "./App.css"; // Import the CSS file

import Feed from "./realtime/Feed";
import Whiteboard from "./realtime/Whiteboard";
import TaskPage from "./realtime/TaskPage";
import Nabar from "./Navbar/Navbar.jsx";

export default function App() {
  return (
    <Router>
      <div className="app-container">
        <nav className="navbar">
          <Link to="/tasks" className="nav-link">
            Tasks
          </Link>
          <Link to="/feed" className="nav-link">
            Live Feed
          </Link>
          <Link to="/whiteboard" className="nav-link">
            Whiteboard
          </Link>
        </nav>

        <Nabar />

        <main className="content">
          <Routes>
            <Route
              path="/"
              element={
                <h2 className="welcome-message">
                  Welcome! Pick a navigation link
                </h2>
              }
            />
            <Route path="/tasks" element={<TaskPage />} />
            <Route path="/feed" element={<Feed />} />
            <Route path="/whiteboard" element={<Whiteboard />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}
