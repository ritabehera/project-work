import express from "express";
import dotenv from "dotenv";
import path from "path";
import { fileURLToPath } from "url";

import dbConnect from "./config/dbConfig.js";
import tasksRoute from "./routes/tasks.routes.js";
import usersRoute from "./routes/users.routes.js";

dotenv.config();

dbConnect();

const app = express();

const PORT = process.env.PORT || 3000;

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "public", "index.html"));
});

app.use("/users", usersRoute);
app.use("/tasks", tasksRoute);

app.listen(PORT, () => {
  console.log(`Server running on ${PORT}`);
});