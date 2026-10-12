const express = require("express");
const router = express.Router();
const multer = require("multer");
const BlogController = require("../controller/blogController");
const BlogCategoryController = require("../controller/BlogCategoryController");

const upload = multer({
  storage: multer.memoryStorage(),
  limits: {
    fileSize: 5 * 1024 * 1024, // 5MB limit
  },
  fileFilter: (req, file, cb) => {
    const allowedTypes = ["image/jpeg", "image/png", "image/webp", "image/gif"];
    if (allowedTypes.includes(file.mimetype)) {
      cb(null, true);
    } else {
      cb(new Error("Only JPEG, PNG, WEBP, and GIF images are allowed"));
    }
  },
});

// ============ Blog Category Routes ============
router.get("/categories", BlogCategoryController.getAllCategories);
router.get("/categories/slug/:slug", BlogCategoryController.getCategoryBySlug);
router.get("/categories/:id", BlogCategoryController.getCategoryById);
router.post("/categories", BlogCategoryController.createCategory);
router.put("/categories/:id", BlogCategoryController.updateCategory);
router.delete("/categories/:id", BlogCategoryController.deleteCategory);

// ============ Blog Routes ============
// Public routes (frontend)
router.get("/published", BlogController.getPublishedBlogs);
router.get("/category/:categorySlug", BlogController.getBlogsByCategory);
router.get("/slug/:slug", BlogController.getBlogBySlug);
router.get("/:id/related", BlogController.getRelatedBlogs);
router.get("/:id", BlogController.getBlogById);

// Admin routes (add authentication middleware)
router.get("/", BlogController.getAllBlogs);
router.post("/", upload.single("image"), BlogController.createBlog);
router.put("/:id", upload.single("image"), BlogController.updateBlog);
router.delete("/:id", BlogController.deleteBlog);
router.patch("/:id/toggle-status", BlogController.toggleStatus);

module.exports = router;