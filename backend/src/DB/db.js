import { Sequelize } from "sequelize";
import dotenv from "dotenv";

dotenv.config();

const sequelize = new Sequelize(process.env.DATABASE_URL, {
    dialect: "postgres",
    logging: false,
    dialectOptions: {
        ssl: {
            require: true,
            rejectUnauthorized: false
        }
    },

    pool: {
        max: 10,
        min: 0,
        acquire: 30000,
        idle: 10000
    }
});

export const connectDB = async () => {
    try {
        await sequelize.authenticate();
        await import("../Model/associations.js");
        await sequelize.sync();
        const userColumns = await sequelize.getQueryInterface().describeTable("users");
        if (!userColumns.developerId) {
            throw new Error("Run npm run db:migrate:tenant before starting the API");
        }
        console.log("Neon Database Connected Successfully");
    } catch (error) {
        console.error("Database Connection Failed:", error.message);
        process.exit(1);
    }
};

export default sequelize;