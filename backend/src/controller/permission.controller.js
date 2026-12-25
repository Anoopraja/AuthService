import Project from "../Model/Project.model.js";
import Permission, { PERMISSION_ACTIONS } from "../Model/tenant/permission.model.js";
import Role from "../Model/tenant/role.model.js";

const isUuid = (value) =>
	typeof value === "string" &&
	/^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(value);

const normalizePermissionKeys = (keys) => {
	if (
		!Array.isArray(keys) ||
		keys.some((key) => typeof key !== "string" || !PERMISSION_ACTIONS.includes(key.trim()))
	) {
		return null;
	}

	const normalized = keys.map((key) => key.trim());
	return new Set(normalized).size === normalized.length ? normalized : null;
};

const findOwnedRole = async (developerId, projectId, roleId) => {
	const project = await Project.findOne({
		where: { id: projectId, developerId },
		attributes: ["id"],
	});
	if (!project) return { error: "Project not found", status: 404 };

	const role = await Role.findOne({
		where: { id: roleId, projectId },
		attributes: ["id"],
	});
	if (!role) return { error: "Role not found", status: 404 };

	return { role };
};

export const getRolePermissions = async (req, res) => {
	const { id: developerId } = req.developer;
	const { projectId, roleId } = req.params;
	if (!isUuid(projectId) || !isUuid(roleId)) {
		return res.status(400).json({ success: false, message: "Invalid project or role id" });
	}

	try {
		const owned = await findOwnedRole(developerId, projectId, roleId);
		if (owned.error) {
			return res.status(owned.status).json({ success: false, message: owned.error });
		}

		const permissions = await Permission.findAll({
			where: { roleId },
			order: [["key", "ASC"]],
		});
		return res.status(200).json({
			success: true,
			message: "Role permissions fetched successfully",
			data: permissions,
		});
	} catch (error) {
		console.error("Role permissions fetch error:", error);
		return res.status(500).json({ success: false, message: "Failed to fetch role permissions" });
	}
};

export const replaceRolePermissions = async (req, res) => {
	const { id: developerId } = req.developer;
	const { projectId, roleId } = req.params;
	const permissionKeys = normalizePermissionKeys(req.body?.permissions);

	if (!isUuid(projectId) || !isUuid(roleId)) {
		return res.status(400).json({ success: false, message: "Invalid project or role id" });
	}
	if (!permissionKeys) {
		return res.status(400).json({
			success: false,
			message: "Permissions must be unique values from read, write, update, and delete",
		});
	}

	try {
		const owned = await findOwnedRole(developerId, projectId, roleId);
		if (owned.error) {
			return res.status(owned.status).json({ success: false, message: owned.error });
		}

		const permissions = await Permission.sequelize.transaction(async (transaction) => {
			await Permission.destroy({ where: { roleId }, transaction });
			if (!permissionKeys.length) return [];

			return Permission.bulkCreate(
				permissionKeys.map((key) => ({ roleId, key })),
				{ transaction },
			);
		});

		return res.status(200).json({
			success: true,
			message: "Role permissions updated successfully",
			data: permissions,
		});
	} catch (error) {
		console.error("Role permissions update error:", error);
		return res.status(500).json({ success: false, message: "Failed to update role permissions" });
	}
};
