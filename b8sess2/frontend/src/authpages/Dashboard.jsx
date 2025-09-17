import { useEffect, useState } from "react";
import "./Dashboard.css";

export default function Dashboard() {
  const [projects, setProjects] = useState([]);
  const [error, setError] = useState(null);
  const [showWelcome, setShowWelcome] = useState(true);

  // 🔥 New states for modals
  const [showAddModal, setShowAddModal] = useState(false);
  const [newProject, setNewProject] = useState({ title: "", description: "" });
  const [editingProject, setEditingProject] = useState(null);

  const token = localStorage.getItem("token");

  // Fetch all projects
  const fetchProjects = async () => {
    try {
      if (!token) {
        setError("No token found. Please login first.");
        return;
      }
      const res = await fetch("http://localhost:5000/api/projects", {
        headers: { Authorization: `Bearer ${token}` },
      });
      if (!res.ok) throw new Error(`Error: ${res.statusText}`);
      const data = await res.json();
      setProjects(data);
    } catch (err) {
      setError(err.message);
    }
  };

  useEffect(() => {
    fetchProjects();
  }, []);

  // Create project
  const handleCreate = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch("http://localhost:5000/api/projects", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(newProject),
      });
      if (!res.ok) throw new Error("Failed to create project");
      setNewProject({ title: "", description: "" });
      setShowAddModal(false);
      fetchProjects();
    } catch (err) {
      setError(err.message);
    }
  };

  // Update project
  const handleUpdate = async () => {
    try {
      const res = await fetch(
        `http://localhost:5000/api/projects/${editingProject._id}`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify(editingProject),
        }
      );
      if (!res.ok) throw new Error("Failed to update project");
      setEditingProject(null);
      fetchProjects();
    } catch (err) {
      setError(err.message);
    }
  };

  // Delete project
  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this project?")) return;
    try {
      const res = await fetch(`http://localhost:5000/api/projects/${id}`, {
        method: "DELETE",
        headers: { Authorization: `Bearer ${token}` },
      });
      if (!res.ok) throw new Error("Failed to delete project");
      fetchProjects();
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div className="dashboard">
      <h2>
        <i className="fas fa-tasks"></i> Project Dashboard
      </h2>

      {/* Welcome Popup */}
      {showWelcome && (
        <div className="welcome-popup">
          <div className="welcome-content">
            <h3>
              <i className="fas fa-robot"></i> Welcome!
            </h3>
            <p>
              Hello {localStorage.getItem("username") || "User"}, manage your
              projects in real-time.
            </p>
            <button onClick={() => setShowWelcome(false)}>Let’s Start 🚀</button>
          </div>
        </div>
      )}

      {/* Add Project Button */}
      <div style={{ textAlign: "center", marginBottom: "20px" }}>
        <button className="btn-primary" onClick={() => setShowAddModal(true)}>
          + Add Project
        </button>
      </div>

      {error && <p className="error">{error}</p>}

      {/* Project List */}
      <ul className="projects">
        {projects.length > 0 ? (
          projects.map((p) => (
            <li key={p._id} className="project-card">
              <h3>
                <i className="fas fa-folder"></i> {p.title}
              </h3>
              <p>{p.description}</p>
              <small>
                <i className="fas fa-user"></i> {p.owner?.name}
              </small>
              <div className="actions">
                <button
                  className="btn-secondary"
                  onClick={() => setEditingProject(p)}
                >
                  Edit
                </button>
                <button
                  className="btn-danger"
                  onClick={() => handleDelete(p._id)}
                >
                  Delete
                </button>
              </div>
            </li>
          ))
        ) : (
          <p>No projects found</p>
        )}
      </ul>

      {/* 🔥 Add Project Modal */}
      {showAddModal && (
        <div className="modal-overlay">
          <div className="modal">
            <h3>Add New Project</h3>
            <form onSubmit={handleCreate}>
              <input
                type="text"
                placeholder="Project Title"
                value={newProject.title}
                onChange={(e) =>
                  setNewProject({ ...newProject, title: e.target.value })
                }
                required
              />
              <textarea
                placeholder="Project Description"
                value={newProject.description}
                onChange={(e) =>
                  setNewProject({ ...newProject, description: e.target.value })
                }
                required
              />
              <div className="modal-actions">
                <button type="submit" className="btn-success">
                  Save
                </button>
                <button
                  type="button"
                  className="btn-secondary"
                  onClick={() => setShowAddModal(false)}
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* 🔥 Edit Project Modal */}
      {editingProject && (
        <div className="modal-overlay">
          <div className="modal">
            <h3>Edit Project</h3>
            <input
              type="text"
              value={editingProject.title}
              onChange={(e) =>
                setEditingProject({ ...editingProject, title: e.target.value })
              }
            />
            <textarea
              value={editingProject.description}
              onChange={(e) =>
                setEditingProject({
                  ...editingProject,
                  description: e.target.value,
                })
              }
            />
            <div className="modal-actions">
              <button className="btn-success" onClick={handleUpdate}>
                Save
              </button>
              <button
                className="btn-secondary"
                onClick={() => setEditingProject(null)}
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
