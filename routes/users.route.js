import express from "express";
import usersController from "../controller/users.contoller";

const usersRoute = express();

usersRoute.use("/users")
usersRoute.post("/register", usersController.register);
usersRoute.post("/login", usersController.login);
usersRoute.get("/:id", usersController.getUser);
usersRoute.get("/logout". usersController.lagout);


export default usersRoute;