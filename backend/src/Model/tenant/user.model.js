import { DataTypes } from "sequelize";
import sequelize from "../../DB/db.js";

const User = sequelize.define(
	"User",
	{
		id: {
			type: DataTypes.UUID,
			defaultValue: DataTypes.UUIDV4,
			primaryKey: true,
		},
		developerId: {
			type: DataTypes.UUID,
			allowNull: false,
			references: { model: "developers", key: "id" },
			onDelete: "CASCADE",
		},
		projectId: {
			type: DataTypes.UUID,
			allowNull: false,
			references: { model: "projects", key: "id" },
			onDelete: "CASCADE",
		},
		roleId: {
			type: DataTypes.UUID,
			allowNull: false,
			references: { model: "roles", key: "id" },
			onDelete: "RESTRICT",
		},
		roleName: {
			type: DataTypes.STRING,
			allowNull: false,
		},
		username: {
			type: DataTypes.STRING,
			allowNull: false,
		},
		email: {
			type: DataTypes.STRING,
			allowNull: false,
		},
		passwordHash: {
			type: DataTypes.STRING,
			allowNull: false,
		},
		phone: {
			type: DataTypes.STRING,
			allowNull: true,
		},
		profileImage: {
			type: DataTypes.STRING,
			allowNull: true,
		},
		metadata: {
			type: DataTypes.JSONB,
			allowNull: true,
		},
		isVerified: {
			type: DataTypes.BOOLEAN,
			allowNull: false,
			defaultValue: false,
		},
		isActive: {
			type: DataTypes.BOOLEAN,
			allowNull: false,
			defaultValue: true,
		},
	},
	{
		tableName: "users",
		timestamps: true,
		defaultScope: {
			attributes: { exclude: ["passwordHash"] },
		},
		indexes: [
			{ unique: true, fields: ["projectId", "email"] },
			{ fields: ["developerId"] },
			{ fields: ["projectId", "roleId"] },
		],
	},
);

export default User;
