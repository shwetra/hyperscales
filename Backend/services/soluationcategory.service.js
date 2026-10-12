const { Subcategory, SoluationCategory } = require("../models");
const { Op } = require("sequelize");
const R2Service = require("./r2.service");

class CategoryService {
  /**
   * Create a new category with image upload
   */
  static async createCategory(data, file) {
    console.log(data)
    try {
      let imageUrl = null;

      // Upload image to R2 if file exists
      if (file) {
        imageUrl = await R2Service.uploadFile(
          file.buffer,
          file.originalname,
          "soluationcategories"
        );
      }

      // Generate slug if not provided
      if (!data.slug) {
        data.slug = this.generateSlug(data.name);
      }

      const categoryData = {
        name: data.name,
        slug: data.slug,
        description: data.description || null,
        content: data.content || null,
        icon: data.icon || null,
        metaTitle: data.metaTitle || null,
        metaDescription: data.metaDescription || null,
        metaKeywords: data.metaKeywords || null,
        order: data.order ? parseInt(data.order) : 0,
        status: data.status || "active",
      };

      // Add image URL if uploaded
      if (imageUrl) categoryData.image = imageUrl;

      const category = await SoluationCategory.create(categoryData);
      return category;
    } catch (error) {
      throw error;
    }
  }

  /**
   * Get all categories
   */
  static async getAllCategories() {
    try {
      const categories = await SoluationCategory.findAll({
        include: [
          {
            model: Subcategory,
            as: "subcategories",
            order: [["order", "ASC"]],
          },
        ],
        order: [["order", "ASC"]],
      });

      return categories;
    } catch (error) {
      throw error;
    }
  }

  /**
   * Get active categories
   */
  static async getActiveCategories() {
    try {
      const categories = await SoluationCategory.findAll({
        where: { status: "active" },
        include: [
          {
            model: Subcategory,
            as: "subcategories",
            where: { status: "active" },
            required: false,
            order: [["order", "ASC"]],
          },
        ],
        order: [["order", "ASC"]],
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
      const category = await SoluationCategory.findByPk(id, {
        include: [
          {
            model: Subcategory,
            as: "subcategories",
            order: [["order", "ASC"]],
          },
        ],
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
   * Get category by slug
   */
  static async getCategoryBySlug(slug) {
    try {
      const category = await SoluationCategory.findOne({
        where: { slug },
        include: [
          {
            model: Subcategory,
            as: "subcategories",
            where: { status: "active" },
            required: false,
            order: [["order", "ASC"]],
          },
        ],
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
  static async updateCategory(id, data, file) {
    try {
      const category = await SoluationCategory.findByPk(id);
      if (!category) {
        throw new Error("Category not found");
      }

      // Handle image upload
      if (file) {
        // Delete old image from R2 if exists
        if (category.image) {
          await R2Service.deleteFile(category.image);
        }
        // Upload new image
        const imageUrl = await R2Service.uploadFile(
          file.buffer,
          file.originalname,
          "soluationcategories"
        );
        data.image = imageUrl;
      }

      // Generate slug if name is updated and slug not provided
      if (data.name && !data.slug) {
        data.slug = this.generateSlug(data.name);
      }

      await category.update({
        name: data.name || category.name,
        slug: data.slug || category.slug,
        description: data.description !== undefined ? data.description : category.description,
        content: data.content !== undefined ? data.content : category.content,
        icon: data.icon !== undefined ? data.icon : category.icon,
        image: data.image !== undefined ? data.image : category.image,
        metaTitle: data.metaTitle !== undefined ? data.metaTitle : category.metaTitle,
        metaDescription: data.metaDescription !== undefined ? data.metaDescription : category.metaDescription,
        metaKeywords: data.metaKeywords !== undefined ? data.metaKeywords : category.metaKeywords,
        order: data.order !== undefined ? parseInt(data.order) : category.order,
        status: data.status || category.status,
      });

      return await SoluationCategory.findByPk(id, {
        include: [
          {
            model: Subcategory,
            as: "subcategories",
            order: [["order", "ASC"]],
          },
        ],
      });
    } catch (error) {
      throw error;
    }
  }

  /**
   * Delete category
   */
  static async deleteCategory(id) {
    try {
      const category = await SoluationCategory.findByPk(id);
      if (!category) {
        throw new Error("Category not found");
      }

      // Delete image from R2 if exists
      if (category.image) {
        await R2Service.deleteFile(category.image);
      }

      await category.destroy();
      return { message: "Category deleted successfully" };
    } catch (error) {
      throw error;
    }
  }

  /**
   * Toggle category status
   */
  static async toggleStatus(id) {
    try {
      const category = await SoluationCategory.findByPk(id);
      if (!category) {
        throw new Error("Category not found");
      }

      const newStatus = category.status === "active" ? "inactive" : "active";
      await category.update({ status: newStatus });

      return category;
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
      .trim()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "");
  }
}

module.exports = CategoryService;