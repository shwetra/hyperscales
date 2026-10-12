// const { Category, FAQ } = require("../Models");

const Category = require("../Models/FaqCategory");
const FAQ = require("../Models/FaqModels");

class CategoryService {
  // Create category
  async createCategory(data) {
    try {
      const category = await Category.create(data);
      return category;
    } catch (error) {
      throw error;
    }
  }

  // Get all categories
  async getAllCategories() {
    try {
      const categories = await Category.findAll({
        order: [["createdAt", "DESC"]],
      });
      return categories;
    } catch (error) {
      throw error;
    }
  }

  // Get category by ID
  async getCategoryById(id) {
    try {
      const category = await Category.findByPk(id);
      if (!category) {
        throw new Error("Category not found");
      }
      return category;
    } catch (error) {
      throw error;
    }
  }

  // Get category by slug
  async getCategoryBySlug(slug) {
    try {
      const category = await Category.findOne({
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

  // Update category
  async updateCategory(id, data) {
    try {
      const category = await Category.findByPk(id);
      if (!category) {
        throw new Error("Category not found");
      }

      await category.update(data);
      return category;
    } catch (error) {
      throw error;
    }
  }

  // Delete category
  async deleteCategory(id) {
    try {
      const category = await Category.findByPk(id);
      if (!category) {
        throw new Error("Category not found");
      }

      // Check if any FAQs use this category
      const faqCount = await FAQ.count({
        where: { category: category.slug }
      });

      if (faqCount > 0) {
        throw new Error(`Cannot delete category. ${faqCount} FAQs are using it.`);
      }

      await category.destroy();
      return { message: "Category deleted successfully" };
    } catch (error) {
      throw error;
    }
  }
}

module.exports = new CategoryService();