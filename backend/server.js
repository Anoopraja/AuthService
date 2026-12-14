import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { connectDB } from "./src/database/db.js";

dotenv.config();

const app = express();

app.use(express.json());
app.use(cors());

app.get("/", (req, res) => {
  res.send("Auth Service is running");
});

const PORT = process.env.PORT || 3000;

await connectDB();


app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});