import express from "express";
import {
  createProjectUser,
  getProjectUsers,
} from "../controller/user.controller.js";
import { requireDeveloper } from "../middleware/requireDeveloper.js";

const route = express.Router();

route.use(requireDeveloper);
route.post("/projects/:projectId", createProjectUser);
route.get("/projects/:projectId", getProjectUsers);

export default route;