// models/Lead.model.js

const { DataTypes } = require("sequelize");
const db = require("../Config/db");
const sequelize = db.sequelize;

const Lead = sequelize.define(
  "Lead",
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },

    // ---------- Lead basic info ----------
    lead_name: {
      type: DataTypes.STRING(150),
      allowNull: false,
    },
    phone: {
      type: DataTypes.STRING(20),
      allowNull: true,
    },
    email: {
      type: DataTypes.STRING(150),
      allowNull: true,
      validate: { isEmail: true },
    },
    company: {
      type: DataTypes.STRING(150),
      allowNull: true,
    },
    service_requirement: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
    channel: {
      type: DataTypes.ENUM("WhatsApp", "Instagram", "Call", "Email", "Other"),
      defaultValue: "WhatsApp",
    },

    // ---------- Assignment (owner + who assigned) ----------
    assigned_to: {
      type: DataTypes.INTEGER, // Admin.id (sales_agent / sales_manager)
      allowNull: true,
      references: { model: "admins", key: "id" },
      comment: "Current owner of the lead",
    },
    assigned_by: {
      type: DataTypes.INTEGER, // who assigned / transferred
      allowNull: true,
      references: { model: "admins", key: "id" },
      comment: "Who last assigned/transferred this lead",
    },
    assigned_at: {
      type: DataTypes.DATE,
      allowNull: true,
    },
    distribution_batch: {
      type: DataTypes.STRING(50), // e.g. "BATCH-2026-08-09-001"
      allowNull: true,
    },

    // ---------- Follow-up remarks ----------
    wa_status: {
      type: DataTypes.STRING(60),
      allowNull: true,
    },
    remark_1: { type: DataTypes.TEXT, allowNull: true },
    remark_2: { type: DataTypes.TEXT, allowNull: true },
    remark_3: { type: DataTypes.TEXT, allowNull: true },
    remark_4: { type: DataTypes.TEXT, allowNull: true },

    // ---------- Status ----------
    lead_status: {
      type: DataTypes.ENUM("New", "Warm", "Cold", "Dead", "Converted"),
      defaultValue: "New",
    },
    dead_reason: {
      type: DataTypes.STRING(150),
      allowNull: true,
    },
    touchpoint_count: {
      type: DataTypes.INTEGER,
      defaultValue: 0,
    },
    last_contact_date: {
      type: DataTypes.DATE,
      allowNull: true,
    },
    entry_date: {
      type: DataTypes.DATEONLY,
      allowNull: true,
    },

    // ---------- Source tracking ----------
    source_file: {
      type: DataTypes.STRING(255), // uploaded excel name
      allowNull: true,
    },
  },
  {
    tableName: "leads",
    timestamps: true,
    indexes: [
      { fields: ["assigned_to"] },
      { fields: ["lead_status"] },
      { fields: ["distribution_batch"] },
    ],
  }
);

module.exports = Lead;