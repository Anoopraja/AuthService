import { DataTypes } from "sequelize";
import sequelize from "../DB/db.js";
import Developer from "./Developer.model.js";

const Project = sequelize.define(
  "Project",
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    name: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    description: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
    schemaName: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    developerId: {
      type: DataTypes.INTEGER,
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
  },
);

export default Project;
