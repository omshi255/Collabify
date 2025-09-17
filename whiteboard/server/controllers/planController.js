import Plan from "../models/Plan.js";
import { asyncHandler } from "../middleware/asyncHandler.js";

export const listPlans = asyncHandler(async (req, res) => {
  const data = await Plan.find().sort({ createdAt: -1 });
  res.json(data);
});

export const getPlan = asyncHandler(async (req, res) => {
  const doc = await Plan.findById(req.params.id);
  if (!doc) return res.status(404).json({ message: "Plan not found" });
  res.json(doc);
});

export const createPlan = asyncHandler(async (req, res) => {
  const doc = await Plan.create(req.body);
  res.status(201).json(doc);
});

export const updatePlan = asyncHandler(async (req, res) => {
  const doc = await Plan.findByIdAndUpdate(req.params.id, req.body, { new: true });
  if (!doc) return res.status(404).json({ message: "Plan not found" });
  res.json(doc);
});

export const deletePlan = asyncHandler(async (req, res) => {
  const doc = await Plan.findByIdAndDelete(req.params.id);
  if (!doc) return res.status(404).json({ message: "Plan not found" });
  res.json({ ok: true });
});
