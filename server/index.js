import express from "express";
import cors from "cors";
import { chatHandler } from "./chat.js";

const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors({ origin: "http://localhost:5173" }));
app.use(express.json({ limit: "64kb" }));

app.post("/api/chat", chatHandler);

app.get("/api/health", (_req, res) => {
  res.json({ status: "ok" });
});

app.listen(PORT, () => {
  console.log(`NEXUS API server running on port ${PORT}`);
});
