import bcrypt from "bcrypt";
import { UniqueConstraintError } from "sequelize";
import Project from "../Model/Project.model.js";
import Role from "../Model/tenant/role.model.js";
import User from "../Model/tenant/user.model.js";

const isUuid = (value) =>
  typeof value === "string" &&
  /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(
    value,
  );

export const createProjectUser = async (req, res) => {
  const { id: developerId } = req.developer;
  const { projectId } = req.params;
  const { username, email, password, roleId, phone } = req.body ?? {};

  if (!isUuid(projectId)) {
    return res.status(400).json({ success: false, message: "Invalid project id" });
  }
  if (
    typeof username !== "string" ||
    !username.trim() ||
    typeof email !== "string" ||
    !email.trim() ||
    typeof password !== "string" ||
    password.length < 8 ||
    Buffer.byteLength(password) > 72 ||
    !isUuid(roleId) ||
    (phone !== undefined && phone !== null && typeof phone !== "string")
  ) {
    return res.status(400).json({
      success: false,
      message: "Valid username, email, password, and roleId are required",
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

    const role = await Role.findOne({
      where: { id: roleId, projectId },
      attributes: ["id", "name"],
    });
    if (!role) {
      return res.status(400).json({
        success: false,
        message: "Role must belong to this project",
      });
    }

    const user = await User.create({
      developerId,
      projectId,
      roleId,
      roleName: role.name,
      username: username.trim(),
      email: email.trim().toLowerCase(),
      passwordHash: await bcrypt.hash(password, 12),
      ...(typeof phone === "string" && phone.trim()
        ? { phone: phone.trim() }
        : {}),
    });
    const userData = user.get({ plain: true });
    delete userData.passwordHash;

    return res.status(201).json({
      success: true,
      message: "Project user created successfully",
      data: userData,
    });
  } catch (error) {
    if (error instanceof UniqueConstraintError || error.original?.code === "23505") {
      return res.status(409).json({
        success: false,
        message: "A user with this email already exists in the project",
      });
    }
    console.error("Project user creation error:", error);
    return res.status(500).json({
      success: false,
      message: "Failed to create project user",
    });
  }
};

export const getProjectUsers = async (req, res) => {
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

    const users = await User.findAll({
      where: { developerId, projectId },
      order: [["createdAt", "DESC"]],
    });
    return res.status(200).json({
      success: true,
      message: "Project users fetched successfully",
      data: users,
    });
  } catch (error) {
    console.error("Project users fetch error:", error);
    return res.status(500).json({
      success: false,
      message: "Failed to fetch project users",
    });
  }
};
