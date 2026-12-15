import express from "express";
import { registerDeveloper , loginDeveloper, logoutDeveloper } from "../controller/developer.controller.js";


const route = express.Router();

route.post("/register", registerDeveloper);
route.post("/login", loginDeveloper);
route.post("/logout", logoutDeveloper);

export default route;