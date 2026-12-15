import express from "express";
import { registerDeveloper } from "../controller/developer.controller.js";


const route = express.Router();

route.post("/register", registerDeveloper);

export default route;