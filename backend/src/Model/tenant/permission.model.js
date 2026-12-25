import { DataTypes } from "sequelize";
import sequelize from "../../DB/db.js";

export const PERMISSION_ACTIONS = ["read", "write", "update", "delete"];

const Permission = sequelize.define(
	"Permission",
	{
		id: {
			type: DataTypes.UUID,
			defaultValue: DataTypes.UUIDV4,
			primaryKey: true,
		},
		roleId: {
			type: DataTypes.UUID,
			allowNull: false,
			references: { model: "roles", key: "id" },
			onDelete: "CASCADE",
		},
		key: {
			type: DataTypes.STRING(100),
			allowNull: false,
			validate: { isIn: [PERMISSION_ACTIONS] },
		},
	},
	{
		tableName: "permissions",
		timestamps: true,
		indexes: [{ unique: true, fields: ["roleId", "key"] }],
	},
);

export default Permission;