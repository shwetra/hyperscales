const { DataTypes } = require("sequelize");
const db = require("../Config/db");
const sequelize = db.sequelize;

const FAQ = sequelize.define(
  "FAQ",
  {
    question: {
      type: DataTypes.TEXT,
      allowNull: false,
    },
    answer: {
      type: DataTypes.TEXT,
      allowNull: false,
    },
    category: {
      type: DataTypes.STRING,
      allowNull: true,
      defaultValue: "general",
    },
    status: {
      type: DataTypes.ENUM("active", "inactive"),
      allowNull: false,
      defaultValue: "active",
    },
  },
  {
    tableName: "faqs",        // Clean table name
    timestamps: true,          // Keep track of creation/update
    indexes: [
      { fields: ["category"] }, // Fast category queries
      { fields: ["status"] },   // Fast status queries
    ],
  }
);

module.exports = FAQ;