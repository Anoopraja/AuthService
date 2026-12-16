import prisma from "../app/db.js";

export const userSignup = (req,res) => {
    try {
        const { name, email, password, role } = req.body ?? {};
    }catch(err){
        return res.status(400).json({
            success: false,
            message:err.message
        })
    }
}

