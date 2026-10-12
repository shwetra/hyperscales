const { DataTypes } = require("sequelize");
const db = require("../Config/db");
const sequelize = db.sequelize;

const Subcategory = sequelize.define(
  "Subcategory",
  {
    name: {
      type: DataTypes.STRING(100),
      allowNull: false,
    },
    slug: {
      type: DataTypes.STRING(100),
      allowNull: false,
    },
    categoryId: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: "soluationcategories",
        key: "id",
      },
      onDelete: "CASCADE",
      onUpdate: "CASCADE",
    },
    image: {
      type: DataTypes.STRING(500),
    },
    icon: {
      type: DataTypes.STRING(100),
    },
    description: {
      type: DataTypes.TEXT,
    },
    content: {
      type: DataTypes.TEXT("long"),
    },
    features: {
      type: DataTypes.JSON,
      defaultValue: [],
    },
    pricing: {
      type: DataTypes.JSON,
    },
    metaTitle: {
      type: DataTypes.STRING(200),
    },
    metaDescription: {
      type: DataTypes.TEXT,
    },
    metaKeywords: {
      type: DataTypes.STRING(200),
    },
    order: {
      type: DataTypes.INTEGER,
      defaultValue: 0,
    },
    status: {
      type: DataTypes.ENUM("active", "inactive"),
      defaultValue: "active",
    },
  },
  {
    tableName: "subcategories",
    timestamps: true,
  }
);

module.exports = Subcategory;