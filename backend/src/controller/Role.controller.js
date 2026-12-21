import { UniqueConstraintError } from "sequelize";
import Project from "../Model/Project.model.js";
import Role from "../Model/tenant/role.model.js";

const isUuid = (value) =>
	typeof value === "string" &&
	/^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(
		value,
	);

export const createProjectRole = async (req, res) => {
	const { id: developerId } = req.developer;
	const { projectId } = req.params;
	const { name, description, isDefault = false } = req.body ?? {};

	if (!isUuid(projectId)) {
		return res.status(400).json({ success: false, message: "Invalid project id" });
	}
	if (
		typeof name !== "string" ||
		!name.trim() ||
		(description !== undefined && description !== null && typeof description !== "string") ||
		typeof isDefault !== "boolean"
	) {
		return res.status(400).json({
			success: false,
			message: "Valid role name, description, and isDefault are required",
		});
	}

	try {
		const project = await Project.findOne({
			where: { id: projectId, developerId },
			attributes: ["id"],
		});
		if (!project) {
			return res.status(404).json({ success: false, message: "Project not found" });
		}

		const role = await Role.sequelize.transaction(async (transaction) => {
			if (isDefault) {
				await Role.update(
					{ isDefault: false },
					{ where: { projectId }, transaction },
				);
			}
			return Role.create(
				{
					projectId,
					name: name.trim(),
					description: description?.trim() || null,
					isDefault,
				},
				{ transaction },
			);
		});

		return res.status(201).json({
			success: true,
			message: "Project role created successfully",
			data: role,
		});
	} catch (error) {
		if (error instanceof UniqueConstraintError || error.original?.code === "23505") {
			return res.status(409).json({
				success: false,
				message: "A role with this name already exists in the project",
			});
		}
		console.error("Project role creation error:", error);
		return res.status(500).json({
			success: false,
			message: "Failed to create project role",
		});
	}
};

export const getProjectRoles = async (req, res) => {
	const { id: developerId } = req.developer;
	const { projectId } = req.params;

	if (!isUuid(projectId)) {
		return res.status(400).json({ success: false, message: "Invalid project id" });
	}

	try {
		const project = await Project.findOne({
			where: { id: projectId, developerId },
			attributes: ["id"],
		});
		if (!project) {
			return res.status(404).json({ success: false, message: "Project not found" });
		}

		const roles = await Role.findAll({
			where: { projectId },
			order: [["name", "ASC"]],
		});
		return res.status(200).json({
			success: true,
			message: "Project roles fetched successfully",
			data: roles,
		});
	} catch (error) {
		console.error("Project roles fetch error:", error);
		return res.status(500).json({
			success: false,
			message: "Failed to fetch project roles",
		});
	}
};
