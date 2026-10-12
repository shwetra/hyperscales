// // Routes/soluationcategory.routes.js
// const express = require("express");
// const router = express.Router();
// const CategoryController = require("../controller/soluationcategory.controller");
// const SubcategoryController = require("../controller/subcategorysoluationcontroller");
// const { uploadSingle } = require("../middleware/upload");

// // ============ Category Routes ============
// // Public routes (no auth required)
// router.get("/active", CategoryController.getActiveCategories);
// router.get("/slug/:slug", CategoryController.getCategoryBySlug);

// // Protected routes (add your auth middleware if needed)
// router.get("/", CategoryController.getAllCategories);
// router.get("/:id", CategoryController.getCategoryById);
// router.post("/", uploadSingle, CategoryController.createCategory);
// router.put("/:id", uploadSingle, CategoryController.updateCategory);
// router.delete("/:id", CategoryController.deleteCategory);
// router.patch("/:id/toggle-status", CategoryController.toggleStatus);

// // ============ Subcategory Routes ============
// router.get("/subcategories/slug/:slug", SubcategoryController.getSubcategoryBySlug);


// router.get("/subcat", SubcategoryController.getAllSub); // ← Line 20
// router.get("/subcategories/:id", SubcategoryController.getSubcategoryById);
// router.post("/subcategories", uploadSingle, SubcategoryController.createSubcategory);
// router.put("/subcategories/:id", uploadSingle, SubcategoryController.updateSubcategory);
// router.delete("/subcategories/:id", SubcategoryController.deleteSubcategory);
// router.patch("/subcategories/:id/toggle-status", SubcategoryController.toggleStatus);

// module.exports = router;



// Routes/soluationcategory.routes.js
const express = require("express");
const router = express.Router();
const CategoryController = require("../controller/soluationcategory.controller");
const SubcategoryController = require("../controller/subcategorysoluationcontroller");
const { uploadSingle } = require("../middleware/upload");

// ============ Category Routes ============
router.get("/active", CategoryController.getActiveCategories);
router.get("/slug/:slug", CategoryController.getCategoryBySlug);
router.get("/", CategoryController.getAllCategories);
router.get("/:id", CategoryController.getCategoryById);
router.post("/", uploadSingle, CategoryController.createCategory);
router.put("/:id", uploadSingle, CategoryController.updateCategory);
router.delete("/:id", CategoryController.deleteCategory);
router.patch("/:id/toggle-status", CategoryController.toggleStatus);

// ============ Subcategory Routes ============
// ✅ IMPORTANT: Specific routes FIRST, parameter routes LAST

// 1. SPECIFIC routes (no parameters)
router.get("/subcat", SubcategoryController.getAllSubcategories); // Your test route

// 2. SLUG routes (specific pattern)
router.get("/subcategories/slug/:slug", SubcategoryController.getSubcategoryBySlug);

// 3. COLLECTION route (no parameters) - THIS WAS THE PROBLEM!
router.get("/subcategories/ss", SubcategoryController.getAllSubcategories); // ✅ MOVED HERE

// 4. PARAMETER routes LAST
router.get("/subcategories/:id", SubcategoryController.getSubcategoryById);
router.post("/subcategories", uploadSingle, SubcategoryController.createSubcategory);
router.put("/subcategories/:id", uploadSingle, SubcategoryController.updateSubcategory);
router.delete("/subcategories/:id", SubcategoryController.deleteSubcategory);
router.patch("/subcategories/:id/toggle-status", SubcategoryController.toggleStatus);

module.exports = router;