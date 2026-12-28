import { registerProjectTenant, loginProjectTenant } from "../controller/tenantes.controller.js";
import express from "express";

const router = express.Router();

router.post("/:projectId/register", registerProjectTenant);
router.post("/:projectId/login", loginProjectTenant);

export default router;