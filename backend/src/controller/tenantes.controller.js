import Developer from "../Model/Developer.model.js";
import Project from "../Model/Project.model.js";
import bcrypt from "bcrypt";
import jsonwebtoken from "jsonwebtoken";

export const registerProjectTenant = async (req, res) => {
    const { name, email, password } = req.body;
if(!name || !email || !password) {
    return res.status(400).json({
        success: false,
        message: "Name, email, and password are required"
        
    })
}
}