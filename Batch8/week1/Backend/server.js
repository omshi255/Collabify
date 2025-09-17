const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const ideaRoutes = require("./routes/ideaRoutes");

console.log("vishal bbatch8 backend");

const app = express();

// ✅ middlewares
app.use(
  cors({
    origin: "http://localhost:5173",
    methods: ["GET", "POST", "PUT", "DELETE"],
    allowedHeaders: ["Content-Type", "Authorization"],
  })
);
app.use(express.json());

// ✅ routes
app.use("/api/ideas", ideaRoutes);

// ✅ test route
app.get("/", (req, res) => {
  res.send("✅ Backend is working!");
});

// ❌ ye last me hona chahiye
app.use((req, res) => {
  res.status(404).json({ message: "Route not found" });
});

mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    app.listen(process.env.PORT, () =>
      console.log(`🚀 Server running at http://localhost:${process.env.PORT}`)
    );
  })
  .catch((err) => console.error(err));
