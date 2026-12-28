import Developer from "../Model/Developer.model.js";
import Project from "../Model/Project.model.js";
import bcrypt from "bcrypt";
import jsonwebtoken from "jsonwebtoken";

import bcrypt from "bcryptjs";
import User from "../models/User.model.js";
import Project from "../models/Project.model.js";

export const registerProjectTenant = async (req, res) => {
    try {
        const { name, email, password } = req.body ?? {};
        const { projectId } = req.params;

        // Validate required fields
        if (
            typeof name !== "string" ||
            typeof email !== "string" ||
            typeof password !== "string" ||
            !name.trim() ||
            !email.trim() ||
            !password
        ) {
            return res.status(400).json({
                success: false,
                message: "Name, email, and password are required"
            });
        }

        const normalizedEmail = email.trim().toLowerCase();

        // Validate email
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailRegex.test(normalizedEmail)) {
            return res.status(400).json({
                success: false,
                message: "Invalid email address"
            });
        }

        // Validate password
        if (
            password.length < 8 ||
            Buffer.byteLength(password, "utf8") > 72
        ) {
            return res.status(400).json({
                success: false,
                message: "Password must be at least 8 characters and at most 72 bytes"
            });
        }

        // Check project
        const project = await Project.findByPk(projectId);

        if (!project || !project.isActive) {
            return res.status(404).json({
                success: false,
                message: "Project not found or inactive"
            });
        }

        // Check existing user inside this project
        const existingUser = await User.findOne({
            where: {
                projectId,
                email: normalizedEmail
            }
        });

        if (existingUser) {
            return res.status(409).json({
                success: false,
                message: "User already exists in this project"
            });
        }

        // Hash password
        const passwordHash = await bcrypt.hash(password, 12);

        // Create project user
        const user = await User.create({
            name: name.trim(),
            email: normalizedEmail,
            passwordHash,
            projectId,
            isVerified: false,
            isActive: true
        });

        return res.status(201).json({
            success: true,
            message: "User registered successfully",
            data: {
                id: user.id,
                name: user.name,
                email: user.email,
                projectId: user.projectId,
                isVerified: user.isVerified,
                createdAt: user.createdAt
            }
        });

    } catch (error) {

        if (error.name === "SequelizeUniqueConstraintError") {
            return res.status(409).json({
                success: false,
                message: "User already exists"
            });
        }

        console.error("Tenant registration error:", error);

        return res.status(500).json({
            success: false,
            message: "Internal server error"
        });
    }
};

export const loginProjectTenant = async (req, res) => {
    try {
        const { email, password } = req.body ?? {};
        const { projectId } = req.params;

        // Validate input
        if (
            typeof email !== "string" ||
            typeof password !== "string" ||
            !email.trim() ||
            !password
        ) {
            return res.status(400).json({
                success: false,
                message: "Email and password are required"
            });
        }

        const normalizedEmail = email.trim().toLowerCase();

        // Check project
        const project = await Project.findByPk(projectId);

        if (!project || !project.isActive) {
            return res.status(404).json({
                success: false,
                message: "Project not found or inactive"
            });
        }

        // Find user inside the specific project
        const user = await User.unscoped().findOne({
            where: {
                projectId,
                email: normalizedEmail
            }
        });

        if (!user) {
            return res.status(401).json({
                success: false,
                message: "Invalid email or password"
            });
        }

        // Verify password
        const isPasswordValid = await bcrypt.compare(
            password,
            user.passwordHash
        );

        if (!isPasswordValid) {
            return res.status(401).json({
                success: false,
                message: "Invalid email or password"
            });
        }

        // Check account status
        if (!user.isActive) {
            return res.status(403).json({
                success: false,
                message: "Account is inactive"
            });
        }

        // Generate access token
        const accessToken = jwt.sign(
            {
                userId: user.id,
                projectId: user.projectId,
                type: "tenant"
            },
            process.env.TENANT_JWT_SECRET,
            {
                expiresIn: "1h",
                issuer: "authconsole",
                audience: String(projectId)
            }
        );

        return res.status(200).json({
            success: true,
            message: "Login successful",
            accessToken,
            data: {
                id: user.id,
                name: user.name,
                email: user.email,
                projectId: user.projectId,
                roleId: user.roleId,
                isVerified: user.isVerified
            }
        });

    } catch (error) {
        console.error("Tenant login error:", error);

        return res.status(500).json({
            success: false,
            message: "Internal server error"
        });
    }
};

// export const getProjectTenants = async (req, res) => {
//     try {
//         const { projectId } = req.params;
//         const developerId = req.developer.id;

//         // Check project ownership
//         const project = await Project.findOne({
//             where: {
//                 id: projectId,
//                 developerId
//             }
//         });

//         if (!project) {
//             return res.status(404).json({
//                 success: false,
//                 message: "Project not found"
//             });
//         }

//         // Pagination
//         const page = Math.max(
//             1, parseInt(req.query.page, 10) || 1
//         );

//         const limit = Math.min(
//             100, Math.max(1, parseInt(req.query.limit, 10) || 20)
//         );

//         const offset = (page - 1) * limit;

//         // Fetch project tenants
//         const { count, rows: tenants } = await User.findAndCountAll({
//             where: {
//                 projectId
//             },
//             attributes: [
//                 "id",
//                 "name",
//                 "email",
//                 "roleId",
//                 "isVerified",
//                 "isActive",
//                 "createdAt",
//                 "updatedAt"
//             ],
//             order: [["createdAt", "DESC"]],
//             limit,
//             offset
//         });

//         return res.status(200).json({
//             success: true,
//             message: "Project tenants fetched successfully",
//             data: tenants,
//             pagination: {
//                 total: count,
//                 page,
//                 limit,
//                 totalPages: Math.ceil(count / limit),
//                 hasNextPage: page * limit < count
//             }
//         });

//     } catch (error) {
//         console.error("Get project tenants error:", error);

//         return res.status(500).json({
//             success: false,
//             message: "Internal server error"
//         });
//     }
// };