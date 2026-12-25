import express from "express";
import {
  createProjectRole,
  deleteProjectRole,
  getProjectRoles,
} from "../controller/Role.controller.js";
import { requireDeveloper } from "../middleware/requireDeveloper.js";

const route = express.Router();

route.use(requireDeveloper);
route.post("/projects/:projectId", createProjectRole);
route.get("/projects/:projectId", getProjectRoles);
route.delete("/projects/:projectId/:roleId", deleteProjectRole);

export default route;