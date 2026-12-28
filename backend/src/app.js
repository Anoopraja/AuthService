import express from "express";
import DevRoute from "../src/route/developer.route.js";
import ProjectRoute from "../src/route/project.route.js";
import RoleRoute from "../src/route/role.route.js";
import tenantRoute from "../src/route/tenant.route.js";
import cookieParser from "cookie-parser";
const app = express();

app.use(express.json());
app.use(cookieParser());

app.get("/", (req, res) => {
  res.send("Hello World!");
});
app.use("/tenant", tenantRoute);
app.use("/project", ProjectRoute);
app.use("/developer", DevRoute);
app.use("/role", RoleRoute);
export default app;
