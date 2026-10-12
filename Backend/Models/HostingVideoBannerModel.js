const { DataTypes } = require("sequelize");
const db = require("../Config/db");
const sequelize = db.sequelize;

const Video = sequelize.define(
  "Video",
  {
    video: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    name: {
      type: DataTypes.STRING,
      allowNull: false,
      unique: true,
    },
    status: {
      type: DataTypes.ENUM("active", "inactive"),
      allowNull: false,
      defaultValue: "active",
    },
  },
  {
    tableName: "videos",
    timestamps: true,
    hooks: {
      beforeUpdate: (video) => {
        if (video.changed('name')) {
          throw new Error('Video name cannot be changed');
        }
      }
    }
  }
);

module.exports = Video;