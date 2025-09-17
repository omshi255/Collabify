import express from "express";
import http from "http";
import { Server as SocketIOServer } from "socket.io";
import dotenv from "dotenv";
import cors from "cors";
import helmet from "helmet";
import morgan from "morgan";

import { connectDB } from "./config/db.js";
import taskRoutes from "./routes/taskRoutes.js";
import articleRoutes from "./routes/articleRoutes.js";
import planRoutes from "./routes/planRoutes.js";
import { notFound, errorHandler } from "./middleware/errorHandler.js";
import { registerSockets } from "./sockets/index.js";

dotenv.config();

const app = express();
app.use(helmet());

app.use(
  cors({
    origin: "http://localhost:8000", // React frontend URL
    methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"],
    credentials: true,
  })
);
app.use(express.json());
app.use(morgan("dev"));

app.use("/api/tasks", taskRoutes);
app.use("/api/plans", planRoutes);
app.use("/api/articles", articleRoutes);

app.use(notFound);
app.use(errorHandler);

const server = http.createServer(app);
const io = new SocketIOServer(server, {
  cors: { origin: "http://localhost:8000" || "*" },
});
registerSockets(io);

const PORT = process.env.PORT || 5000;

connectDB(process.env.MONGODB_URI)
  .then(() =>
    server.listen(PORT, () =>
      console.log(`Server is running on http://localhost:${PORT}`)
    )
  )
  .catch((err) => {
    console.error("DB CONNECTION FAILED.", err);
  });
