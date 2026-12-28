import {
	getProjectTenant,
	loginProjectAdmin,
	loginProjectTenant,
	registerProjectTenant,
} from "../controller/tenantes.controller.js";
import express from "express";
import { requireTenant, requireTenantRole } from "../middleware/requireTenant.js";

const router = express.Router();

router.post("/:projectId/register", registerProjectTenant);
router.post("/:projectId/admin/login", loginProjectAdmin);
router.post("/:projectId/login", loginProjectTenant);
router.get("/:projectId/me", requireTenant, getProjectTenant);
router.get("/:projectId/admin/me", requireTenant, requireTenantRole("admin"), getProjectTenant);

export default router;