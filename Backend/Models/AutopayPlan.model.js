const { DataTypes } = require("sequelize");
const db = require("../Config/db");
const sequelize = db.sequelize;

const AutopayPlan = sequelize.define(
  "AutopayPlan",
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    whmcs_product_id: {
      type: DataTypes.STRING(50),
      allowNull: false,
    },
    billing_cycle: {
      type: DataTypes.STRING(30),
      allowNull: false,
    },
    razorpay_plan_id: {
      type: DataTypes.STRING(100),
      allowNull: false,
      unique: true,
    },
    amount: {
      type: DataTypes.DECIMAL(10, 2),
      allowNull: false,
    },
    is_active: {
      type: DataTypes.BOOLEAN,
      allowNull: false,
      defaultValue: true,
    },
  },
  {
    tableName: "autopay_plans",
    timestamps: true,
    createdAt: "created_at",
    updatedAt: "updated_at",
    indexes: [
      {
        unique: true,
        fields: ["whmcs_product_id", "billing_cycle"],
        name: "uq_product_cycle",
      },
    ],
  }
);

module.exports = AutopayPlan;