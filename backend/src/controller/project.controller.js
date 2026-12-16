import prisma from "../database/db.js";

export const createProject = async (req, res) => {
    try{
        const { id } = req.developer;z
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