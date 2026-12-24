import { DataTypes } from "sequelize";
import sequelize from "../../DB/db.js";

const Role = sequelize.define(
	"Role",
	{
		id: {
			type: DataTypes.UUID,
			defaultValue: DataTypes.UUIDV4,
			primaryKey: true,
		},
		projectId: {
			type: DataTypes.UUID,
			allowNull: false,
			references: { model: "projects", key: "id" },
			onDelete: "CASCADE",
		},
		name: {
			type: DataTypes.STRING,
			allowNull: false,
		},
		description: {
			type: DataTypes.TEXT,
			allowNull: true,
		},
		isDefault: {
			type: DataTypes.BOOLEAN,
			allowNull: false,
			defaultValue: false,
		},
	},
	
	{
		tableName: "roles",
		timestamps: true,
		indexes: [
			{ unique: true, fields: ["projectId", "id"] },
			{ unique: true, fields: ["projectId", "name"] },
		],
	},
);

export default Role;
