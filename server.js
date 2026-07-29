import express from "express";
import dotenv from "dotenv";
import dbConnect from "./config/dbConfig.js";
import usersRoute from "./routes/users.route.js";
import tasksRoute from "./routes/tasks.route.js";

dotenv.config();

dbConnect();

const app = express();
const port = process.env.PORT || 3000;

app.use(express.json());
app.use(express.static("public"));

app.get("/", (req, res) => {
    res.send("Hello World!");
});

app.use("/users", usersRoute);
app.use("/tasks", tasksRoute);

app.listen(port, () => {
    console.log(`Example app listening on port ${port}`);
});