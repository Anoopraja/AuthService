import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";
import dotenv from "dotenv";
import { connectDB } from "./src/DB/db.js";
import developerRoute from "./src/route/developer.route.js";
import projectRoute from "./src/route/project.route.js";
import userRoute from "./src/route/user.route.js";
import roleRoute from "./src/route/role.route.js";
import tenantRoute from "./src/route/tenant.route.js";

dotenv.config();

const app = express();
const allowedOrigins = (process.env.CLIENT_ORIGIN || "http://localhost:5173")
  .split(",")
  .map((origin) => origin.trim().replace(/\/+$/, ""))
  .filter(Boolean);
app.use(express.json());
app.use(cors({
  origin(origin, callback) {
    if (!origin || allowedOrigins.includes(origin)) {
      return callback(null, true);
    }
    return callback(new Error("Origin is not allowed by CORS"));
  },
  credentials: true,
}));
app.use(cookieParser());
app.use("/developer", developerRoute);
app.use("/project", projectRoute);
app.use("/user", userRoute);
app.use("/role", roleRoute);
app.use("/tenant", tenantRoute);

app.get("/", (req, res) => {
  res.send("Auth Service is running");
});

const PORT = process.env.PORT || 3000;

await connectDB();

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});