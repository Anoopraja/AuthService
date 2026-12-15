import prisma from "../database/db.js";
import bcrypt from "bcrypt";

export const registerDeveloper = async (req, res) => {
    try {
        const { username, phone, email, password } = req.body ?? {};

        // Validate required fields
        if (
            typeof username !== "string" ||
            typeof phone !== "string" ||
            typeof email !== "string" ||
            typeof password !== "string" ||
            !username.trim() ||
            !phone.trim() ||
            !email.trim() ||
            !password
        ) {
            return res.status(400).json({
                success: false,
                message: "All fields are required"
            });
        }

        const normalizedEmail = email.trim().toLowerCase();

        // Validate password
        if (password.length < 8 || Buffer.byteLength(password) > 72) {
            return res.status(400).json({
                success: false,
                message: "Password must be at least 8 characters and at most 72 bytes"
            });
        }

        // Check existing developer
        const existingDeveloper = await prisma.developer.findUnique({
            where: {
                email: normalizedEmail
            }
        });

        if (existingDeveloper) {
            return res.status(409).json({
                success: false,
                message: "Developer already exists"
            });
        }

        // Hash password
        const passwordHash = await bcrypt.hash(password, 12);

        // Create developer
        const developer = await prisma.developer.create({
            data: {
                name: username.trim(),
                phone: phone.trim(),
                email: normalizedEmail,
                passwordHash
            },
            omit: {
                passwordHash: true
            }
        });

        return res.status(201).json({
            success: true,
            message: "Developer registered successfully",
            data: developer
        });

    } catch (error) {
        console.error("Registration error:", error);

        if (error.code === "P2002") {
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

export default registerDeveloper;