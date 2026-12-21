import Project from "../Model/Project.model.js";

const parseProjectId = (value) => {
  if (typeof value !== "string" || !/^[1-9]\d*$/.test(value)) return null;
  const id = Number(value);
  return Number.isSafeInteger(id) ? id : null;
};

export const createProject = async (req, res) => {
  try {
    const { id } = req.developer;
    const { name, description } = req.body ?? {};

    if (!name || typeof name !== "string" || !name.trim()) {
      return res.status(400).json({
        success: false,
        message: "Project name is required",
      });
    }

    if (
      description !== undefined &&
      description !== null &&
      typeof description !== "string"
    ) {
      return res
        .status(400)
        .json({ success: false, message: "Description must be a string" });
    }

    const project = await Project.create({
      name: name.trim(),
      description: description?.trim() || null,
      developerId: id,
    });

    return res.status(201).json({
      success: true,
      message: "Project created successfully",
      data: project,
    });
  } catch (err) {
    return res.status(500).json({
      success: false,
      message: err.message || "Failed to create project",
    });
  }
};

export const deleteProject = async (req, res) => {
  try {
    const { projectId } = req.params;
    const id = parseProjectId(projectId);
    if (id === null) {
      return res
        .status(400)
        .json({ success: false, message: "Invalid project id" });
    }

    const project = await Project.findOne({
      where: { id, developerId: req.developer.id },
    });
    if (!project) {
      return res
        .status(404)
        .json({ success: false, message: "Project not found" });
    }
    await project.destroy();

    return res.status(200).json({
      success: true,
      message: "Project deleted successfully",
      data: project,
    });
  } catch (err) {
    return res.status(500).json({
      success: false,
      message: err.message || "Failed to delete project",
    });
  }
};

export const getAllProject = async (req, res) => {
  try {
    const { id } = req.developer;
    // const { projectId } = req.project

    if (!id) {
      return res.status(400).json({
        success: false,
        message: "id nhi hai malik",
      });
    }
    const projects = await Project.findAll({
      where: { developerId: id },
      order: [["createdAt", "DESC"]],
    });
    if (!projects || projects.length === 0) {
      return res.status(404).json({
        success: false,
        message: "No projects found for this developer",
      });
    }
    return res.status(200).json({
      success: true,
      message: "Projects fetched successfully",
      data: projects,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message || "Failed to fetch projects",
    });
  }
};

export const getProjectById = async (req, res) => {
  try {
    const { projectId } = req.params;
    const { id: developerId } = req.developer;
    const id = parseProjectId(projectId);
    if (id === null) {
      return res.status(400).json({
        success: false,
        message: "id nhi hai malik",
      });
    }
    const project = await Project.findOne({
      where: { id, developerId },
    });
    if (!project) {
      return res.status(404).json({
        success: false,
        message: "Project not found for this developer",
      });
    }
    return res.status(200).json({
      success: true,
      message: "Project fetched successfully",
      data: project,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message || "Failed to fetch project",
    });
  }
};

export const updateProject = async (req, res) => {
  const { projectId } = req.params;
  const { id: developerId } = req.developer;
  const { name, description } = req.body ?? {};
  const id = parseProjectId(projectId);

  if (id === null) {
    return res.status(400).json({
      success: false,
      message: "Invalid project id",
    });
  }

  if (name !== undefined && (typeof name !== "string" || !name.trim())) {
    return res
      .status(400)
      .json({ success: false, message: "Project name must not be empty" });
  }
  if (
    description !== undefined &&
    description !== null &&
    typeof description !== "string"
  ) {
    return res
      .status(400)
      .json({ success: false, message: "Description must be a string" });
  }

  try {
    const updates = {};
    if (name !== undefined) updates.name = name.trim();
    if (description !== undefined)
      updates.description = description?.trim() || null;

    const project = await Project.findOne({ where: { id, developerId } });
    if (!project) {
      return res
        .status(404)
        .json({ success: false, message: "Project not found" });
    }
    await project.update(updates);

    return res.status(200).json({
      success: true,
      message: "Project updated successfully",
      data: project,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message || "Failed to update project",
    });
  }
};
