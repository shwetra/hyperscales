const { DataTypes } = require("sequelize");
const db = require("../Config/db");
const sequelize = db.sequelize;

const OTP = sequelize.define(
  "OTP",
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    mobile: {
      type: DataTypes.STRING(20),
      allowNull: false, // ✅ Required since we only use mobile
    },
    otp: {
      type: DataTypes.STRING(6),
      allowNull: false,
    },
    purpose: {
      type: DataTypes.ENUM("signup", "login", "reset_password"),
      allowNull: false,
      defaultValue: "signup",
    },
    is_used: {
      type: DataTypes.BOOLEAN,
      allowNull: false,
      defaultValue: false,
    },
    expires_at: {
      type: DataTypes.DATE,
      allowNull: false,
    },
    attempts: {
      type: DataTypes.INTEGER,
      allowNull: false,
      defaultValue: 0,
    },
  },
  {
    tableName: "otps",
    timestamps: true,
    underscored: true,
    indexes: [
      {
        fields: ["mobile"],
      },
      {
        fields: ["otp"],
      },
      {
        fields: ["expires_at"],
      },
      {
        fields: ["purpose"],
      },
    ],
  }
);

module.exports = OTP;