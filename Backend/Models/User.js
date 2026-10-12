const { DataTypes } = require("sequelize");
const db = require("../Config/db");
const sequelize = db.sequelize;

const User = sequelize.define(
  "User",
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
      validate: {
        isEmail: true,
      },
    },
    password: {
      type: DataTypes.STRING(255),
      allowNull: true, 
    },
    firstname: {
      type: DataTypes.STRING(100),
      allowNull: false,
    },
    lastname: {
      type: DataTypes.STRING(100),
      allowNull: false,
    },
    business_name: {
      type: DataTypes.STRING(255),
      allowNull: true,
    },
    mobile: {
      type: DataTypes.STRING(20),
      allowNull: true,
    },
    whmcs_client_id: {
      type: DataTypes.INTEGER,
      allowNull: true,
      comment: "WHMCS client ID for this user",
    },
    oauth_provider: {
      type: DataTypes.ENUM("local", "google", "facebook"),
      allowNull: false,
      defaultValue: "local",
    },
    oauth_id: {
      type: DataTypes.STRING(255),
      allowNull: true,
    },
    oauth_token: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
    is_verified: {
      type: DataTypes.BOOLEAN,
      allowNull: false,
      defaultValue: false,
    },
    status: {
      type: DataTypes.ENUM("active", "inactive", "suspended"),
      allowNull: false,
      defaultValue: "active",
    },
  },
  {
    tableName: "users",
    timestamps: true,
    indexes: [
      {
        fields: ["email"],
      },
      {
        fields: ["mobile"],
      },
      {
        fields: ["whmcs_client_id"], 
      },
      {
        fields: ["oauth_provider", "oauth_id"],
      },
    ],
  }
);

module.exports = User;