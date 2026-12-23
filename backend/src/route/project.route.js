import express from "express";
import {
  createProject,
  deleteProject,
  getAllProject,
  getProjectById,
  updateProject,
} from "../controller/project.controller.js";
import { requireDeveloper } from "../middleware/requireDeveloper.js";

const route = express.Router();

route.use(requireDeveloper);
route.post("/create", createProject);
route.delete("/delete/:projectId", deleteProject);
route.get("/all", getAllProject);
route.get("/:projectId", getProjectById);
route.put("/update/:projectId", updateProject);
export default route;
