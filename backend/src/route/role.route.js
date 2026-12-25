import express from "express";
import {
  createProjectRole,
  deleteProjectRole,
  getProjectRoles,
} from "../controller/Role.controller.js";
import {
  getRolePermissions,
  replaceRolePermissions,
} from "../controller/permission.controller.js";
import { requireDeveloper } from "../middleware/requireDeveloper.js";

const route = express.Router();

route.use(requireDeveloper);
route.post("/projects/:projectId", createProjectRole);
route.get("/projects/:projectId", getProjectRoles);
route.delete("/projects/:projectId/:roleId", deleteProjectRole);
route.get("/projects/:projectId/:roleId/permissions", getRolePermissions);
route.put("/projects/:projectId/:roleId/permissions", replaceRolePermissions);

export default route;