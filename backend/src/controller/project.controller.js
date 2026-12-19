import mongoose from "mongoose";
import Project from "../Model/Project.model.js";

export const createProject = async (req, res) => {
    try{
        const { id } = req.developer;
        const { name, description } = req.body ?? {};

        if(!name || typeof name !== "string" || !name.trim()){
            return res.status(400).json({
                success: false,
                message: "Project name is required"
            })
        }

        if (description !== undefined && description !== null && typeof description !== "string") {
            return res.status(400).json({ success: false, message: "Description must be a string" });
        }

        const project = await Project.create({
            name: name.trim(),
            description: description?.trim() || null,
            developerId: id,
        });

        return res.status(201).json({
            success: true,
            message: "Project created successfully",
            data: project
        })
    }
    catch(err){
        return res.status(500).json({
            success: false,
            message: err.message || "Failed to create project"
        })
    }
}

export const deleteProject = async (req, res) => {
    try {
        const { projectId } = req.params;
        if (!mongoose.isValidObjectId(projectId)) {
            return res.status(400).json({ success: false, message: "Invalid project id" });
        }

        const project = await Project.findOneAndDelete({
            _id: projectId,
            developerId: req.developer.id,
        });
        if (!project) {
            return res.status(404).json({ success: false, message: "Project not found" });
        }

        return res.status(200).json({ success: true, message: "Project deleted successfully", data: project });
    } catch (err) {
        return res.status(500).json({ success: false, message: err.message || "Failed to delete project" });
    }
}

export const getAllProject = async (req,res) => {
    try {
        const { id } = req.developer
        // const { projectId } = req.project

        if(!id){
            return res.status(400).json({
                success:false,
                message:"id nhi hai malik"
            })
        }
        const projects = await Project.find({ developerId: id }).sort({ createdAt: -1 });
        if(!projects || projects.length === 0){
            return res.status(404).json({
                success: false,
                message: "No projects found for this developer"
            })
        }
        return res.status(200).json({
            success: true,
            message: "Projects fetched successfully",
            data: projects
        })
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message || "Failed to fetch projects"
        })
    }
}

export const getProjectById = async (req,res) => {
    try {
        const { projectId } = req.params;
        const { id: developerId } = req.developer;
        if (!mongoose.isValidObjectId(projectId)) {
            return res.status(400).json({
                success:false,
                message:"id nhi hai malik"
            })
        }
        const project = await Project.findOne({ _id: projectId, developerId });
        if(!project){
            return res.status(404).json({
                success: false,
                message: "Project not found for this developer"
            })
        }
        return res.status(200).json({
            success: true,
            message: "Project fetched successfully",
            data: project
        })


    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message || "Failed to fetch project"
        })
    }
}

export const updateProject = async (req,res) => {
    const { projectId } = req.params;
    const { id: developerId } = req.developer;
    const { name, description } = req.body ?? {}

    if (!mongoose.isValidObjectId(projectId)) {
        return res.status(400).json({
            success:false,
            message:"Invalid project id"
        })
    }

    if (name !== undefined && (typeof name !== "string" || !name.trim())) {
        return res.status(400).json({ success: false, message: "Project name must not be empty" });
    }
    if (description !== undefined && description !== null && typeof description !== "string") {
        return res.status(400).json({ success: false, message: "Description must be a string" });
    }

    try {
        const updates = {};
        if (name !== undefined) updates.name = name.trim();
        if (description !== undefined) updates.description = description?.trim() || null;

        const project = await Project.findOneAndUpdate(
            { _id: projectId, developerId },
            { $set: updates },
            { new: true, runValidators: true },
        );
        if (!project) {
            return res.status(404).json({ success: false, message: "Project not found" });
        }

        return res.status(200).json({
            success: true,
            message: "Project updated successfully",
            data: project
        })
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message || "Failed to update project"
        })
    }
}