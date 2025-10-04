import express from "express";
import helmet from "helmet";
import path from "path";
import { fileURLToPath } from "url";

import { morganLogger, fileErrorLogger } from "./config/logger.js";
import cors from "./config/cors.js";
import usersRoutes from "./routes/users.routes.js";
import cardsRoutes from "./routes/cards.routes.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();

app.use(helmet());
app.use(cors);
app.use(express.json());
app.use(morganLogger);
app.use("/public", express.static(path.join(__dirname, "../public")));

app.get("/api/health", (req, res) => res.json({ ok: true }));

app.use("/api/users", usersRoutes);
app.use("/api/cards", cardsRoutes);

app.get("/", (req, res) =>
  res.sendFile(path.join(__dirname, "../public/index.html")),
);

app.use((err, req, res, next) => fileErrorLogger(err, req, res, next));
app.use((err, req, res, next) => {
  const status = err.status || 500;
  res.status(status).json({ success: false, message: err.message || "Server error" });
});

export default app;
