import express from "express";
import { registerDeveloper , loginDeveloper, logoutDeveloper, getDeveloper, deleteDeveloper } from "../controller/developer.controller.js";

const route = express.Router();

route.post("/register", registerDeveloper);
route.post("/login", loginDeveloper);
route.post("/logout", logoutDeveloper);
route.get("/me", getDeveloper);
route.delete("/delete", deleteDeveloper);

export default route;