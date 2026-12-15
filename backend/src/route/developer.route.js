import express from "express";
import { registerDeveloper , loginDeveloper } from "../controller/developer.controller.js";


const route = express.Router();

route.post("/register", registerDeveloper);
route.post("/login", loginDeveloper);

export default route;