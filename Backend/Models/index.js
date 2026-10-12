// const BlogCategory = require("./BlogCategoryModels");
// const Blog = require("./BlogModels");
// const SoluationCategory = require("./SoluationCategory");
// const Contact = require("./Contact");
// const ContactPage = require("./ContactPage");
// const Subcategory = require("./Subcategory");

// // Blog Category relationships
// BlogCategory.hasMany(Blog, {
//   foreignKey: "categoryId",
//   as: "blogs",
// });

// Blog.belongsTo(BlogCategory, {
//   foreignKey: "categoryId",
//   as: "category",
// });

// // Contact relationships
// ContactPage.hasMany(Contact, {
//   foreignKey: "contactPageId",
//   as: "messages",
// });

// Contact.belongsTo(ContactPage, {
//   foreignKey: "contactPageId",
//   as: "page",
// });

// // Solution Category relationships
// SoluationCategory.hasMany(Subcategory, {
//   foreignKey: "categoryId",
//   as: "subcategories",
//   onDelete: "CASCADE",
// });

// Subcategory.belongsTo(SoluationCategory, {
//   foreignKey: "categoryId",
//   as: "category",
// });

// module.exports = {
//   BlogCategory,
//   Blog,
//   Contact,
//   ContactPage,
//   SoluationCategory,
//   Subcategory,
// };




// ============================================
// EXISTING MODELS
// ============================================
const BlogCategory = require("./BlogCategoryModels");
const Blog = require("./BlogModels");
const SoluationCategory = require("./SoluationCategory");
const Contact = require("./Contact");
const ContactPage = require("./ContactPage");
const Subcategory = require("./Subcategory");

// ============================================
// NEW AUTH MODELS
// ============================================
const User = require("./User");
const OTP = require("./OTP");

// ============================================
// EXISTING RELATIONSHIPS
// ============================================

// Blog Category relationships
BlogCategory.hasMany(Blog, {
  foreignKey: "categoryId",
  as: "blogs",
});

Blog.belongsTo(BlogCategory, {
  foreignKey: "categoryId",
  as: "category",
});

// Contact relationships
ContactPage.hasMany(Contact, {
  foreignKey: "contactPageId",
  as: "messages",
});

Contact.belongsTo(ContactPage, {
  foreignKey: "contactPageId",
  as: "page",
});

// Solution Category relationships
SoluationCategory.hasMany(Subcategory, {
  foreignKey: "categoryId",
  as: "subcategories",
  onDelete: "CASCADE",
});

Subcategory.belongsTo(SoluationCategory, {
  foreignKey: "categoryId",
  as: "category",
});

// ============================================
// EXPORT ALL MODELS
// ============================================
module.exports = {
  // Existing Models
  BlogCategory,
  Blog,
  SoluationCategory,
  Contact,
  ContactPage,
  Subcategory,
  
  // New Auth Models
  User,
  OTP,
};