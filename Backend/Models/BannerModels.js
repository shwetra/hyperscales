const { DataTypes } = require("sequelize");
// Import the entire module and destructure
const db = require("../Config/db");
const sequelize = db.sequelize;

const Banner = sequelize.define(
  "Banner",
  {
    image: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    alt: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    status: {
      type: DataTypes.ENUM("active", "inactive"),
      allowNull: false,
      defaultValue: "active",
    },
  },
  {
    tableName: "banners",
    timestamps: true,
  }
);

module.exports = Banner;