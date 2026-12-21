import { DataTypes } from "sequelize";
import sequelize from "../DB/db.js";
import Developer from "./Developer.model.js";

const Project = sequelize.define(
  "Project",
  {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
    },
    name: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    description: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
    developerId: {
      type: DataTypes.UUID,
      allowNull: false,
      references: {
        model: Developer,
        key: "id",
      },
      onDelete: "CASCADE",
    },
    isActive: {
      type: DataTypes.BOOLEAN,
      allowNull: false,
      defaultValue: true,
    },
  },
  {
    tableName: "projects",
    timestamps: true,
    indexes: [{ unique: true, fields: ["developerId", "id"] }],
  },
);

export default Project;
