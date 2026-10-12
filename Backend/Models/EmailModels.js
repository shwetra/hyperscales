const { DataTypes } = require("sequelize");
const db = require("../Config/db");
const sequelize = db.sequelize;

const EmailOTP = sequelize.define(
  "EmailOTP",
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    email: {
      type: DataTypes.STRING(255),
      allowNull: false,
      validate: {
        isEmail: true,
      },
    },
    otp: {
      type: DataTypes.STRING(6),
      allowNull: false,
    },
    purpose: {
      type: DataTypes.ENUM("signup", "login", "reset_password", "verify_email"),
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
    tableName: "email_otps",
    timestamps: true,
    underscored: true,
    indexes: [
      {
        fields: ["email"],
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

module.exports = EmailOTP;