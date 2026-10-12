const { DataTypes } = require("sequelize");
const db = require("../Config/db");
const sequelize = db.sequelize;

const BlogCategory = sequelize.define(
  "BlogCategory",
  {
    name: {
      type: DataTypes.STRING,
      allowNull: false,
      unique: true,
    },
    slug: {
      type: DataTypes.STRING,
      allowNull: false,
      unique: true,
    },
  },
  {
    tableName: "blogcategories",
    timestamps: true,
  }
);

module.exports = BlogCategory;