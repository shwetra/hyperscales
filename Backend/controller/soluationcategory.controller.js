const CategoryService = require("../services/soluationcategory.service");

class CategoryController {
  /**
   * Create a new category
   */
  static async createCategory(req, res) {
            console.log(req)

    try {
      // Image is optional for categories
      const category = await CategoryService.createCategory(req.body, req.file || null);

      res.status(201).json({
        success: true,
        message: "Category created successfully",
        data: category,
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message || "Failed to create category",
      });
    }
  }

  /**
   * Get all categories
   */
  static async getAllCategories(req, res) {
    try {
      const categories = await CategoryService.getAllCategories();

      res.status(200).json({
        success: true,
        data: categories,
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message || "Failed to fetch categories",
      });
    }
  }

  /**
   * Get active categories
   */
  static async getActiveCategories(req, res) {
    try {
      const categories = await CategoryService.getActiveCategories();

      res.status(200).json({
        success: true,
        data: categories,
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message || "Failed to fetch active categories",
      });
    }
  }

  /**
   * Get category by ID
   */
  static async getCategoryById(req, res) {
    try {
      const { id } = req.params;
      const category = await CategoryService.getCategoryById(id);

      res.status(200).json({
        success: true,
        data: category,
      });
    } catch (error) {
      const statusCode = error.message === "Category not found" ? 404 : 500;
      res.status(statusCode).json({
        success: false,
        message: error.message || "Failed to fetch category",
      });
    }
  }

  /**
   * Get category by slug
   */
  static async getCategoryBySlug(req, res) {
    try {
      const { slug } = req.params;
      const category = await CategoryService.getCategoryBySlug(slug);

      res.status(200).json({
        success: true,
        data: category,
      });
    } catch (error) {
      const statusCode = error.message === "Category not found" ? 404 : 500;
      res.status(statusCode).json({
        success: false,
        message: error.message || "Failed to fetch category",
      });
    }
  }

  /**
   * Update category
   */
  static async updateCategory(req, res) {
    try {
      const { id } = req.params;
      const category = await CategoryService.updateCategory(
        id,
        req.body,
        req.file || null
      );

      res.status(200).json({
        success: true,
        message: "Category updated successfully",
        data: category,
      });
    } catch (error) {
      const statusCode = error.message === "Category not found" ? 404 : 500;
      res.status(statusCode).json({
        success: false,
        message: error.message || "Failed to update category",
      });
    }
  }

  /**
   * Delete category
   */
  static async deleteCategory(req, res) {
    try {
      const { id } = req.params;
      const result = await CategoryService.deleteCategory(id);

      res.status(200).json({
        success: true,
        message: result.message,
      });
    } catch (error) {
      const statusCode = error.message === "Category not found" ? 404 : 500;
      res.status(statusCode).json({
        success: false,
        message: error.message || "Failed to delete category",
      });
    }
  }

  /**
   * Toggle category status
   */
  static async toggleStatus(req, res) {
    try {
      const { id } = req.params;
      const category = await CategoryService.toggleStatus(id);

      res.status(200).json({
        success: true,
        message: `Category status updated to ${category.status}`,
        data: category,
      });
    } catch (error) {
      const statusCode = error.message === "Category not found" ? 404 : 500;
      res.status(statusCode).json({
        success: false,
        message: error.message || "Failed to toggle category status",
      });
    }
  }
}

module.exports = CategoryController;