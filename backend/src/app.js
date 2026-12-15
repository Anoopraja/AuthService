import express from "express";
import DevRoute from "../src/route/developer.route.js";
const app = express();

app.use(express.json());

app.get("/", (req, res) => {
  res.send("Hello World!");
});

app.use("/developer", DevRoute);
export default app;