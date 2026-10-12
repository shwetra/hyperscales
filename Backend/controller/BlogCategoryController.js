const BlogCategoryService = require("../services/blogCategory.service");

class BlogCategoryController {
    // Create a new category
  static async createCategory(req, res) {
    try {
      const category = await BlogCategoryService.createCategory(req.body);

      res.status(201).json({
        success: true,
        message: "Category created successfully",
        data: category,
      });
    } catch (error) {
      const statusCode = error.message.includes("already exists") ? 400 : 500;
      res.status(statusCode).json({
        success: false,
        message: error.message || "Failed to create category",
      });
    }
  }


//    Get all categories
  static async getAllCategories(req, res) {
    try {
      const categories = await BlogCategoryService.getAllCategories();

      res.status(200).json({
        success: true,
        count: categories.length,
        data: categories,
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message || "Failed to fetch categories",
      });
    }
  }

  
    // Get category by ID
   
  static async getCategoryById(req, res) {
    try {
      const { id } = req.params;
      const category = await BlogCategoryService.getCategoryById(id);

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

  
    // Get category by slug
   
  static async getCategoryBySlug(req, res) {
    try {
      const { slug } = req.params;
      const category = await BlogCategoryService.getCategoryBySlug(slug);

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

  
  // Update category
   
  static async updateCategory(req, res) {
    try {
      const { id } = req.params;
      const category = await BlogCategoryService.updateCategory(id, req.body);

      res.status(200).json({
        success: true,
        message: "Category updated successfully",
        data: category,
      });
    } catch (error) {
      const statusCode = error.message === "Category not found" ? 404 : 
                         error.message.includes("already exists") ? 400 : 500;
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
      const result = await BlogCategoryService.deleteCategory(id);

      res.status(200).json({
        success: true,
        message: result.message,
      });
    } catch (error) {
      const statusCode = error.message === "Category not found" ? 404 : 400;
      res.status(statusCode).json({
        success: false,
        message: error.message || "Failed to delete category",
      });
    }
  }
}

module.exports = BlogCategoryController;