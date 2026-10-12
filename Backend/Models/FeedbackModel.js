const { DataTypes } = require("sequelize");
const db = require("../Config/db");
const sequelize = db.sequelize;

const Feedback = sequelize.define(
  "Feedback",
  {
    fullName: {
      type: DataTypes.STRING,
      allowNull: false,
      validate: {
        notEmpty: {
          msg: "Full name is required"
        }
      }
    },
    companyName: {
      type: DataTypes.STRING,
      allowNull: false,
      validate: {
        notEmpty: {
          msg: "Company/Organization name is required"
        }
      }
    },
    email: {
      type: DataTypes.STRING,
      allowNull: false,
      validate: {
        isEmail: {
          msg: "Please provide a valid email address"
        },
        notEmpty: {
          msg: "Email is required"
        }
      }
    },
    rating: {
      type: DataTypes.ENUM(
        "★★★★★ Excellent",
        "★★★★☆ Good",
        "★★★☆☆ Average",
        "★★☆☆☆ Poor",
        "★☆☆☆☆ Bad"
      ),
      allowNull: false,
      defaultValue: "★★★★★ Excellent"
    },
    feedback: {
      type: DataTypes.TEXT,
      allowNull: false,
      validate: {
        notEmpty: {
          msg: "Feedback is required"
        },
        len: {
          args: [10, 1000],
          msg: "Feedback must be between 10 and 1000 characters"
        }
      }
    },
    username: {
      type: DataTypes.STRING,
      allowNull: true,
    },
    status: {
      type: DataTypes.ENUM("active", "inactive"),
      allowNull: false,
      defaultValue: "inactive",
    },
    isActive: {
      type: DataTypes.VIRTUAL,
      get() {
        return this.status === "active";
      },
      set(value) {
        this.status = value ? "active" : "inactive";
      }
    }
  },
  {
    tableName: "feedbacks",
    timestamps: true,
    indexes: [
      { fields: ["email"] },
      { fields: ["status"] },
      { fields: ["createdAt"] },
      { fields: ["status", "createdAt"] }, // Composite index for filtering active feedbacks by date
    ],
    hooks: {
      beforeCreate: (feedback) => {
        if (!feedback.username && feedback.fullName) {
          // Generate username from full name
          feedback.username = `@${feedback.fullName.toLowerCase().replace(/\s/g, '_')}`;
        }
      }
    }
  }
);

module.exports = Feedback;