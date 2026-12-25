import Developer from "./Developer.model.js";
import Project from "./Project.model.js";
import Role from "./tenant/role.model.js";
import Permission from "./tenant/permission.model.js";
import User from "./tenant/user.model.js";

Developer.hasMany(Project, { foreignKey: "developerId", as: "projects" });
Project.belongsTo(Developer, { foreignKey: "developerId", as: "developer" });

Developer.hasMany(User, { foreignKey: "developerId", as: "users" });
User.belongsTo(Developer, { foreignKey: "developerId", as: "developer" });

Project.hasMany(User, { foreignKey: "projectId", as: "users" });
User.belongsTo(Project, { foreignKey: "projectId", as: "project" });

Project.hasMany(Role, { foreignKey: "projectId", as: "roles" });
Role.belongsTo(Project, { foreignKey: "projectId", as: "project" });

Role.hasMany(User, { foreignKey: "roleId", as: "users" });
User.belongsTo(Role, { foreignKey: "roleId", as: "role" });

Role.hasMany(Permission, { foreignKey: "roleId", as: "permissions" });
Permission.belongsTo(Role, { foreignKey: "roleId", as: "role" });