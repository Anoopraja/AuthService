import prisma from "../database/db.js";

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

        const project = await prisma.project.create({
            data: {
                name: name.trim(),
                description: description?.trim() || null,
                developerId: id     
            }
        })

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
    try{
        const { id } = req.project
        if(!id){
            return res.status(400).json({
                success:false,
                message:"delete krne k liye kuch hona bhi to chahiye"
            })
        }
    }
    catch(err){
        return res.status(500).json({
            success:false,
            message:err.message
        })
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
        const projects = await prisma.project.findMany({
            where: {
                developerId: id,
            }
        })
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
        const {id} = req.project
        const { developerId } = req.developer
        if(!id || !developerId){
            return res.status(400).json({
                success:false,
                message:"id nhi hai malik"
            })
        }
        const project = await prisma.project.findFirst({
            where: {
                id: id,
                developerId: developerId
            }
        })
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
    const { id } = req.project
    const { developerId } = req.developer
    const { name, description } = req.body ?? {}

    if(!id || !developerId){
        return res.status(400).json({
            success:false,
            message:"id nhi hai malik"
        })
    }

    try {
        const project = await prisma.project.update({
            where: {
                id: id,
                developerId: developerId
            },
            data: {
                name: name?.trim() || undefined,
                description: description?.trim() || undefined
            }
        })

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