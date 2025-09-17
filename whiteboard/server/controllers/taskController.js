import Task from "../models/Task.js";
import { asyncHandler } from "../middleware/asyncHandler.js";

export const listTasks = asyncHandler(async (req, res) => {
  const { q, status } = req.query;
  const filter = {};
  if (status) filter.status = status;
  if (q) filter.title = { $regex: q, $options: "i" };
  const tasks = await Task.find(filter).sort({ createdAt: -1 });
  res.json(tasks);
});

export const getTask = asyncHandler(async (req, res) => {
  const t = await Task.findById(req.params.id);
  if (!t) return res.status(404).json({ message: "Task not found" });
  res.json(t);
});

export const createTask = asyncHandler(async (req, res) => {
  const t = await Task.create(req.body);
  res.status(201).json(t);
});

export const updateTask = asyncHandler(async (req, res) => {
  const t = await Task.findByIdAndUpdate(req.params.id, req.body, { new: true });
  if (!t) return res.status(404).json({ message: "Task not found" });
  res.json(t);
});

export const deleteTask = asyncHandler(async (req, res) => {
  const t = await Task.findByIdAndDelete(req.params.id);
  if (!t) return res.status(404).json({ message: "Task not found" });
  res.json({ ok: true });
});
