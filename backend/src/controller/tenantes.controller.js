import bcrypt from "bcrypt";
import jsonwebtoken from "jsonwebtoken";
import Project from "../Model/Project.model.js";
import Role from "../Model/tenant/role.model.js";
import User from "../Model/tenant/user.model.js";

const isUuid = (value) =>
    typeof value === "string" &&
    /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(value);

export const registerProjectTenant = async (req, res) => {
    try {
        const { name, email, password } = req.body ?? {};
        const { projectId } = req.params;

        if (!isUuid(projectId)) {
            return res.status(400).json({ success: false, message: "Invalid project id" });
        }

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
        const project = await Project.findOne({
            where: { id: projectId, isActive: true }
        });

        if (!project) {
            return res.status(404).json({
                success: false,
                message: "Project not found or inactive"
            });
        }

        const defaultRole = await Role.findOne({
            where: { projectId, isDefault: true }
        });
        if (!defaultRole || defaultRole.name.trim().toLowerCase() === "admin") {
            return res.status(409).json({
                success: false,
                message: "This project does not have a non-admin default role for registration"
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
            developerId: project.developerId,
            projectId,
            roleId: defaultRole.id,
            roleName: defaultRole.name,
            username: name.trim(),
            email: normalizedEmail,
            passwordHash,
            isVerified: false,
            isActive: true
        });

        return res.status(201).json({
            success: true,
            message: "User registered successfully",
            data: {
                id: user.id,
                username: user.username,
                email: user.email,
                projectId: user.projectId,
                roleId: user.roleId,
                roleName: user.roleName,
                isVerified: user.isVerified,
                createdAt: user.createdAt
            }
        });

    } catch (error) {

        if (error.name === "SequelizeUniqueConstraintError" || error.original?.code === "23505") {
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

const createProjectLoginHandler = (adminOnly) => async (req, res) => {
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

        if (!/^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(projectId)) {
            return res.status(400).json({ success: false, message: "Invalid project id" });
        }

        // Check project
        const project = await Project.findOne({
            where: { id: projectId, isActive: true }
        });

        if (!project) {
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
            },
            include: [{ model: Role, as: "role", attributes: ["id", "name"] }]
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

        const roleName = String(user.role?.name ?? user.roleName ?? "");
        const isAdmin = roleName.trim().toLowerCase() === "admin";
        if (isAdmin !== adminOnly) {
            return res.status(403).json({
                success: false,
                message: adminOnly ? "This account is not an administrator" : "Administrators must use the admin login endpoint"
            });
        }

        const tokenSecret = process.env.TENANT_JWT_SECRET || process.env.JWT_SECRET;
        if (!tokenSecret) {
            return res.status(500).json({
                success: false,
                message: "Tenant authentication is not configured"
            });
        }

        // Generate access token
        const accessToken = jsonwebtoken.sign(
            {
                userId: String(user.id),
                projectId: String(user.projectId),
                roleId: String(user.roleId),
                roleName,
                type: "tenant",
            },
            tokenSecret,
            {
                algorithm: "HS256",
                expiresIn: "1h",
                issuer: "authconsole",
                audience: String(projectId),
            }
        );

        return res.status(200).json({
            success: true,
            message: "Login successful",
            accessToken,
            data: {
                id: user.id,
                username: user.username,
                email: user.email,
                projectId: user.projectId,
                roleId: user.roleId,
                roleName,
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

export const loginProjectTenant = createProjectLoginHandler(false);
export const loginProjectAdmin = createProjectLoginHandler(true);

export const getProjectTenant = async (req, res) => {
    try {
        const user = await User.findOne({
            where: { id: req.tenant.userId, projectId: req.tenant.projectId },
            attributes: ["id", "username", "email", "projectId", "roleId", "roleName", "isVerified", "isActive", "createdAt"],
        });
        if (!user || !user.isActive) {
            return res.status(404).json({ success: false, message: "User not found or inactive" });
        }
        return res.status(200).json({ success: true, data: user });
    } catch (error) {
        console.error("Tenant profile fetch error:", error);
        return res.status(500).json({ success: false, message: "Failed to fetch tenant profile" });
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