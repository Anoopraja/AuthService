import express from "express";
import { createProject } from "../controller/project.controller.js";

const route = express.Router();

route.post("/create",createProject)

export default route;