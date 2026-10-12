const { DataTypes } = require("sequelize");
const db = require("../Config/db");
const sequelize = db.sequelize;

const ContactPage = sequelize.define(
  "ContactPage",
  {
    // Page Meta
    pageTitle: {
      type: DataTypes.STRING(200),
      allowNull: false,
      defaultValue: "Contact Us",
    },
    pageSubtitle: {
      type: DataTypes.STRING(200),
      allowNull: false,
      defaultValue: "Get In Touch",
    },
    pageDescription: {
      type: DataTypes.TEXT,
      allowNull: false,
      defaultValue: "We provide reliable, secure, and high-performance hosting solutions tailored to your needs, ensuring fast, scalable, and hassle-free online experiences.",
    },

    // Emails (stored as JSON array)
    emails: {
      type: DataTypes.JSON,
      allowNull: false,
      defaultValue: [],
      validate: {
        isValidEmailArray(value) {
          if (!Array.isArray(value)) {
            throw new Error("Emails must be an array");
          }
          const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
          for (const email of value) {
            if (!emailRegex.test(email)) {
              throw new Error(`Invalid email format: ${email}`);
            }
          }
        },
      },
    },

    // Phone Numbers (stored as JSON array)
    phoneNumbers: {
      type: DataTypes.JSON,
      allowNull: false,
      defaultValue: [],
      validate: {
        isValidPhoneArray(value) {
          if (!Array.isArray(value)) {
            throw new Error("Phone numbers must be an array");
          }
        },
      },
    },

    // Addresses (stored as JSON array)
    addresses: {
      type: DataTypes.JSON,
      allowNull: false,
      defaultValue: [],
    },

    // Social Links (stored as JSON array of objects)
    socialLinks: {
      type: DataTypes.JSON,
      allowNull: false,
      defaultValue: [],
      validate: {
        isValidSocialLinks(value) {
          if (!Array.isArray(value)) {
            throw new Error("Social links must be an array");
          }
          for (const link of value) {
            if (!link.name || !link.url || !link.icon) {
              throw new Error("Each social link must have name, url, and icon");
            }
          }
        },
      },
    },

    // Form Settings
    formTitle: {
      type: DataTypes.STRING(100),
      allowNull: false,
      defaultValue: "Submit Message",
    },
    formSubmitButtonText: {
      type: DataTypes.STRING(50),
      allowNull: false,
      defaultValue: "Send Message",
    },
    formSuccessMessage: {
      type: DataTypes.TEXT,
      allowNull: false,
      defaultValue: "Thank you for your message! We'll get back to you soon.",
    },

    // SEO
    metaTitle: {
      type: DataTypes.STRING(200),
      allowNull: true,
    },
    metaDescription: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
    metaKeywords: {
      type: DataTypes.STRING(200),
      allowNull: true,
    },

    // Status
    status: {
      type: DataTypes.ENUM("active", "inactive"),
      allowNull: false,
      defaultValue: "active",
    },
  },
  {
    tableName: "contact_pages",
    timestamps: true,
  }
);

module.exports = ContactPage;