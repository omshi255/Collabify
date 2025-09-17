import React, { useEffect, useState } from "react";
import { api } from "../api/http.js";
import "./TaskPage.css";

// A reusable component for each task item
const TaskItem = ({ task, onUpdate, onDelete }) => {
  const getStatusClass = (status) => {
    switch (status) {
      case "in-progress":
        return "status-in-progress";
      case "done":
        return "status-done";
      default:
        return "status-todo";
    }
  };

  return (
    <li className={`task-item ${getStatusClass(task.status)}`}>
      <span className="task-title">{task.title}</span>
      <span className="task-status">{task.status}</span>
      <div className="task-actions">
        <button
          onClick={() => onUpdate(task._id, "done")}
          className="update-btn"
        >
          Mark Done
        </button>
        <button onClick={() => onDelete(task._id)} className="delete-btn">
          Delete
        </button>
      </div>
    </li>
  );
};

export default function TaskPage() {
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState("");
  const [status, setStatus] = useState("todo");

  // Load tasks on initial render
  useEffect(() => {
    loadTasks();
  }, []);

  const loadTasks = async () => {
    try {
      const data = await api.listTasks();
      setTasks(data);
    } catch (error) {
      console.error("Failed to load tasks:", error);
    }
  };

  const handleAddTask = async () => {
    if (!title.trim()) {
      alert("Task title cannot be empty!");
      return;
    }
    await api.createTask({ title, status });
    setTitle("");
    loadTasks();
  };

  const handleUpdateTask = async (id, newStatus) => {
    await api.updateTask(id, { status: newStatus });
    loadTasks();
  };

  const handleDeleteTask = async (id) => {
    await api.deleteTask(id);
    loadTasks();
  };

  return (
    <div className="task-container">
      <h2 className="title">Task Manager</h2>

      <div className="input-group">
        <input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Enter a task title..."
          className="task-input"
        />
        <select
          value={status}
          onChange={(e) => setStatus(e.target.value)}
          className="status-select"
        >
          <option value="todo">To-Do</option>
          <option value="in-progress">In-Progress</option>
          <option value="done">Done</option>
        </select>
        <button onClick={handleAddTask} className="add-btn">
          Add Task
        </button>
      </div>

      {tasks.length > 0 ? (
        <ul className="task-list">
          {tasks.map((t) => (
            <TaskItem
              key={t._id}
              task={t}
              onUpdate={handleUpdateTask}
              onDelete={handleDeleteTask}
            />
          ))}
        </ul>
      ) : (
        <p className="no-tasks">No tasks found. Add a new one!</p>
      )}
    </div>
  );
}
