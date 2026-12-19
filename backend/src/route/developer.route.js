import express from "express";
import {
  registerDeveloper,
  loginDeveloper,
  logoutDeveloper,
  getDeveloper,
  deleteDeveloper,
} from "../controller/developer.controller.js";
import { requireDeveloper } from "../middleware/requireDeveloper.js";

const route = express.Router();

route.post("/register", registerDeveloper);
route.post("/login", loginDeveloper);
route.post("/logout", logoutDeveloper);
route.get("/me", requireDeveloper, getDeveloper);
route.delete("/delete", requireDeveloper, deleteDeveloper);

export default route;
