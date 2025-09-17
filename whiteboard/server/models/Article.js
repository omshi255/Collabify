import mongoose from "mongoose";

const ArticleSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    body: { type: String, default: "" },
    author: { type: String, default: "Anonymous" },
    tags: [{ type: String }]
  },
  { timestamps: true }
);

export default mongoose.model("Article", ArticleSchema);
