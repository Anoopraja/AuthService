import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";
import dotenv from "dotenv";
import { connectDB } from "./src/DB/db.js";
import developerRoute from "./src/route/developer.route.js";
import projectRoute from "./src/route/project.route.js";

dotenv.config();

const app = express();

app.use(express.json());
app.use(cors());
app.use(cookieParser());
app.use("/developer", developerRoute);
app.use("/project", projectRoute);

app.get("/", (req, res) => {
  res.send("Auth Service is running");
});

const PORT = process.env.PORT || 3000;

await connectDB();

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});