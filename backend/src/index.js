const express = require("express");
const cors = require("cors");
require("dotenv").config();

const app = express();
const PORT = process.env.PORT || 3001;
const FRONTEND_URL = process.env.FRONTEND_URL || "http://localhost:5173";

app.use(cors({ origin: FRONTEND_URL }));
app.use(express.json());

let tasks = [
  {
    id: 1,
    title: "Crear backend con Express",
    completed: false,
  },
];

let nextId = 2;

app.get("/api/tasks", (req, res) => {
  res.json(tasks);
});

app.post("/api/tasks", (req, res) => {
  const { title, completed = false } = req.body;

  if (!title || title.trim() === "") {
    return res.status(400).json({ error: "El titulo de la tarea es obligatorio." });
  }

  const newTask = {
    id: nextId,
    title: title.trim(),
    completed: Boolean(completed),
  };

  tasks.push(newTask);
  nextId += 1;

  return res.status(201).json(newTask);
});

app.put("/api/tasks/:id", (req, res) => {
  const taskId = Number(req.params.id);
  const { title, completed } = req.body;

  const task = tasks.find((item) => item.id === taskId);

  if (!task) {
    return res.status(404).json({ error: "Tarea no encontrada." });
  }

  if (title !== undefined) {
    if (!title || title.trim() === "") {
      return res.status(400).json({ error: "El titulo de la tarea no puede estar vacio." });
    }

    task.title = title.trim();
  }

  if (completed !== undefined) {
    task.completed = Boolean(completed);
  }

  return res.json(task);
});

app.delete("/api/tasks/:id", (req, res) => {
  const taskId = Number(req.params.id);
  const taskExists = tasks.some((item) => item.id === taskId);

  if (!taskExists) {
    return res.status(404).json({ error: "Tarea no encontrada." });
  }

  tasks = tasks.filter((item) => item.id !== taskId);

  return res.status(204).send();
});

app.use((err, req, res, next) => {
  if (err instanceof SyntaxError && err.status === 400 && "body" in err) {
    return res.status(400).json({ error: "El cuerpo de la peticion no es JSON valido." });
  }

  return next(err);
});

app.use((req, res) => {
  res.status(404).json({ error: "Ruta no encontrada." });
});

app.listen(PORT, () => {
  console.log(`API running on http://localhost:${PORT}`);
});
