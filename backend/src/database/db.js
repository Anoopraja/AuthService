import "dotenv/config";
import "./dns.js";

import { PrismaClient } from "../generated/prisma/client.ts";
import { PrismaPg } from "@prisma/adapter-pg";

const adapter = new PrismaPg({
  connectionString: process.env.DATABASE_URL,
  connectionTimeoutMillis: 30000,
  idleTimeoutMillis: 30000,
  keepAlive: true,
  max: 5
});

const prisma = new PrismaClient({ adapter });

export const connectDB = async () => {
  try {
    // console.log("Connecting to PostgreSQL...");

    await prisma.$connect();
    // await prisma.$queryRaw`SELECT 1`;

    console.log("Prisma PostgreSQL connected");
  } catch (error) {
    console.error("Database connection failed:", error);
    process.exit(1);
  }
};

export default prisma;