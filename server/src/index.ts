import express from "express";
import cors from "cors";
import { addProject, listProjects, type Project } from "./data.js";

const app = express();
app.use(cors());
app.use(express.json());

const CATEGORIES: Project["category"][] = ["Bilim", "Sanat", "Teknoloji"];

app.get("/api/health", (_req, res) => {
  res.json({ status: "ok", uptime: process.uptime() });
});

app.get("/api/projects", (_req, res) => {
  res.json(listProjects());
});

app.post("/api/projects", (req, res) => {
  const { title, student, category } = req.body ?? {};

  if (typeof title !== "string" || title.trim() === "") {
    return res.status(400).json({ error: "title alanı zorunludur" });
  }
  if (typeof student !== "string" || student.trim() === "") {
    return res.status(400).json({ error: "student alanı zorunludur" });
  }
  if (!CATEGORIES.includes(category)) {
    return res
      .status(400)
      .json({ error: `category şunlardan biri olmalı: ${CATEGORIES.join(", ")}` });
  }

  const project = addProject({
    title: title.trim(),
    student: student.trim(),
    category,
  });
  res.status(201).json(project);
});

const PORT = Number(process.env.PORT) || 3001;
app.listen(PORT, () => {
  console.log(`[bilsem-server] API http://localhost:${PORT} adresinde çalışıyor`);
});
