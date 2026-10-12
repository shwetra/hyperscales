const { BlogCategory } = require("../models");

class BlogCategoryService {
  /**
   * Create a new category
   */
  static async createCategory(data) {
    try {
      // Generate slug if not provided
      if (!data.slug) {
        data.slug = this.generateSlug(data.name);
      }

      const category = await BlogCategory.create(data);
      return category;
    } catch (error) {
      if (error.name === "SequelizeUniqueConstraintError") {
        throw new Error("Category name or slug already exists");
      }
      throw error;
    }
  }

  /**
   * Get all categories
   */
  static async getAllCategories() {
    try {
      const categories = await BlogCategory.findAll({
        order: [["createdAt", "DESC"]],
      });
      return categories;
    } catch (error) {
      throw error;
    }
  }

  /**
   * Get category by ID
   */
  static async getCategoryById(id) {
    try {
      const category = await BlogCategory.findByPk(id);
      if (!category) {
        throw new Error("Category not found");
      }
      return category;
    } catch (error) {
      throw error;
    }
  }

  /**
   * Get category by slug
   */
  static async getCategoryBySlug(slug) {
    try {
      const category = await BlogCategory.findOne({
        where: { slug },
      });
      if (!category) {
        throw new Error("Category not found");
      }
      return category;
    } catch (error) {
      throw error;
    }
  }

  /**
   * Update category
   */
  static async updateCategory(id, data) {
    try {
      const category = await BlogCategory.findByPk(id);
      if (!category) {
        throw new Error("Category not found");
      }

      // Generate new slug if name is updated and slug not provided
      if (data.name && !data.slug) {
        data.slug = this.generateSlug(data.name);
      }

      await category.update(data);
      return category;
    } catch (error) {
      if (error.name === "SequelizeUniqueConstraintError") {
        throw new Error("Category name or slug already exists");
      }
      throw error;
    }
  }

  /**
   * Delete category
   */
  static async deleteCategory(id) {
    try {
      const category = await BlogCategory.findByPk(id);
      if (!category) {
        throw new Error("Category not found");
      }

      // Check if any blogs use this category
      const { Blog } = require("../models");
      const blogCount = await Blog.count({
        where: { categoryId: id },
      });

      if (blogCount > 0) {
        throw new Error(
          `Cannot delete category. ${blogCount} blog(s) are using it. Please reassign or delete them first.`
        );
      }

      await category.destroy();
      return { message: "Category deleted successfully" };
    } catch (error) {
      throw error;
    }
  }

  /**
   * Generate slug helper
   */
  static generateSlug(name) {
    return name
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "");
  }
}

module.exports = BlogCategoryService;