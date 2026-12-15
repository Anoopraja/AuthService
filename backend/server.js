import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { connectDB } from "./src/database/db.js";
import developerRoute from "./src/route/developer.route.js";

dotenv.config();

const app = express();

app.use(express.json());
app.use(cors());
app.use("/developer", developerRoute);

app.get("/", (req, res) => {
  res.send("Auth Service is running");
});

const PORT = process.env.PORT || 3000;

await connectDB();


app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});