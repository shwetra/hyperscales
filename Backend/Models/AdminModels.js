// models/Admin.model.js

const { DataTypes } = require("sequelize");
const db = require("../Config/db");
const sequelize = db.sequelize;

const Admin = sequelize.define(
  "Admin",
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    email: {
      type: DataTypes.STRING(255),
      allowNull: false,
      unique: true,
      validate: { isEmail: true },
    },
    password: {
      type: DataTypes.STRING(255),
      allowNull: false,
    },
    firstname: {
      type: DataTypes.STRING(100),
      allowNull: false,
    },
    lastname: {
      type: DataTypes.STRING(100),
      allowNull: false,
    },
    mobile: {
      type: DataTypes.STRING(20),
      allowNull: true,
    },
    role: {
      type: DataTypes.ENUM(
        'super_admin',
        'admin',
        'developer',
        'sales_manager',
        'sales_agent',
        'support_manager',
        'support_agent',
        'accountant',
        'marketing_manager',
        'marketing_agent'
      ),
      allowNull: false,
      defaultValue: 'support_agent',
    },
    role_level: {
      type: DataTypes.INTEGER,
      allowNull: false,
      defaultValue: 1,
    },
    permissions: {
      type: DataTypes.JSON,
      allowNull: true,
      defaultValue: {},
    },
    page_access: {
      type: DataTypes.JSON,
      allowNull: true,
      defaultValue: [],
    },
    api_access: {
      type: DataTypes.JSON,
      allowNull: true,
      defaultValue: [],
    },
    module_access: {
      type: DataTypes.JSON,
      allowNull: true,
      defaultValue: [],
    },
    status: {
      type: DataTypes.ENUM("active", "inactive", "suspended"),
      allowNull: false,
      defaultValue: "active",
    },
    last_login: {
      type: DataTypes.DATE,
      allowNull: true,
    },
    created_by: {
      type: DataTypes.INTEGER,
      allowNull: true,
    },
    refresh_token: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
  },
  {
    tableName: "admins",
    timestamps: true,
  }
);

module.exports = Admin;