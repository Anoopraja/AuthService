import Developer from "../Model/Developer.model.js";
import Project from "../Model/Project.model.js";
import bcrypt from "bcrypt";
import jsonwebtoken from "jsonwebtoken";

const getDeveloperCookieOptions = () => {
    const isProduction = process.env.NODE_ENV === "production";
    return {
        httpOnly: true,
        secure: isProduction,
        sameSite: isProduction ? "none" : "lax",
        path: "/",
    };
};

export const registerDeveloper = async (req, res) => {
    try {
        const { username, phone, gmail, password } = req.body ?? {};
        // Validate required fields
        if (
            typeof username !== "string" ||
            typeof gmail !== "string" ||
            typeof password !== "string" ||
            (phone !== undefined && phone !== null && typeof phone !== "string") ||
            !username.trim() ||
            !gmail.trim() ||
            !password
        ) {
            return res.status(400).json({
                success: false,
                message: "All fields are required"
            });
        }

        const normalizedGmail = gmail.trim().toLowerCase();
        const normalizedPhone = typeof phone === "string" && phone.trim()
            ? phone.trim()
            : null;

        // Validate password
        if (password.length < 8 || Buffer.byteLength(password) > 72) {
            return res.status(400).json({
                success: false,
                message: "Password must be at least 8 characters and at most 72 bytes"
            });
        }

        // Check existing developer
        const existingDeveloper = await Developer.findOne({ gmail: normalizedGmail });

        if (existingDeveloper) {
            return res.status(409).json({
                success: false,
                message: "Developer already exists"
            });
        }

        // Hash password
        const passwordHash = await bcrypt.hash(password, 12);

        // Create developer
        const developer = await Developer.create({
            username: username.trim(),
            ...(normalizedPhone ? { phone: normalizedPhone } : {}),
            gmail: normalizedGmail,
            passwordHash,
        });

        return res.status(201).json({
            success: true,
            message: "Developer registered successfully",
            data: developer
        });

    } catch (error) {
        console.error("Registration error:", error);

        if (error.code === 11000 || error.code === "P2002") {
            return res.status(409).json({
                success: false,
                message: "Developer already exists"
            });
        }

        return res.status(500).json({
            success: false,
            message: "Registration failed"
        });
    }
};

export const loginDeveloper = async (req, res) => {
    try {
        const { gmail, password } = req.body ?? {};

        // Validate required fields
        if (
            typeof gmail !== "string" ||
            typeof password !== "string" ||
            !gmail.trim() ||
            !password
        ) {
            return res.status(400).json({
                success: false,
                message: "Gmail and password are required"
            });
        }

        const normalizedGmail = gmail.trim().toLowerCase();

        // Find developer
        const developer = await Developer.findOne({ gmail: normalizedGmail }).select("+passwordHash");

        if (!developer) {
            return res.status(401).json({
                success: false,
                message: "Invalid email or password"
            });
        }

        // Verify password
        const isPasswordValid = await bcrypt.compare(
            password,
            developer.passwordHash
        );

        if (!isPasswordValid) {
            return res.status(401).json({
                success: false,
                message: "Invalid email or password"
            });
        }

        // Check account status
        if (!developer.isActive) {
            return res.status(403).json({
                success: false,
                message: "Account is inactive"
            });
        }

        // Validate JWT secret
        if (!process.env.JWT_SECRET) {
            throw new Error("JWT_SECRET is not configured");
        }

        // Generate JWT token
        const token = jsonwebtoken.sign(
            {
                id: developer.id,
                type: "developer"
            },
            process.env.JWT_SECRET,
            {
                algorithm: "HS256",
                expiresIn: "1h"
            }
        );
            res.cookie("developerToken", token, {
                ...getDeveloperCookieOptions(),
            maxAge: 60 * 60 * 1000,
        });

        return res.status(200).json({
            success: true,
            message: "Login successful",
            token,
            data: {
                id: developer.id,
                username: developer.username,
                gmail: developer.gmail,
                profileImage: developer.profileImage,
                isVerified: developer.isVerified
            }
        });

    } catch (error) {
        console.error("Developer login error:", error);

        return res.status(500).json({
            success: false,
            message: "Login failed"
        });
    }
};

export const logoutDeveloper = (req, res) => {
    res.clearCookie("developerToken", getDeveloperCookieOptions());
    return res.status(200).json({
        success: true,
        message: "Logout successful"
    });
}


export const getDeveloper = async (req, res) => {
    try {
        const { id } = req.developer;

        const developer = await Developer.findById(id);

        if (!developer) {
            return res.status(404).json({
                success: false,
                message: "Developer not found"
            });
        }

        if (!developer.isActive) {
            return res.status(403).json({
                success: false,
                message: "Account is inactive"
            });
        }

        return res.status(200).json({
            success: true,
            message: "Developer fetched successfully",
            data: developer
        });

    } catch (error) {
        console.error(error);

        return res.status(500).json({
            success: false,
            message: "Failed to fetch developer"
        });
    }
};

export const deleteDeveloper = async (req, res) => {
    const { id } = req.developer;
    try {
        const developer = await Developer.findById(id);
        if (!developer) {
            return res.status(404).json({ success: false, message: "Developer not found" });
        }

        await Project.deleteMany({ developerId: developer._id });
        await developer.deleteOne();
        return res.status(200).json({
            success: true,
            message: "Developer deleted successfully",
            data: developer,
        });
    } catch (err) {
        return res.status(500).json({
            success: false,
            message: err.message || "Failed to delete developer",
        });
    }
};