// services/subcategorysoluationservice.js
const { Subcategory, SoluationCategory } = require("../models");
const { Op } = require("sequelize");
const R2Service = require("./r2.service");

class SubcategoryService {
  /**
   * Create a new subcategory with image upload
   */
  static async createSubcategory(data, file) {
    try {
      console.log('🔍 ===== CREATE SUBCATEGORY =====');
      console.log('📝 Data received:', data);
      
      // ✅ Parse categoryId
      const categoryId = parseInt(data.categoryId);
      if (isNaN(categoryId) || categoryId === 0) {
        throw new Error('Invalid categoryId. Must be a number.');
      }
      
      console.log('📝 Looking for category with ID:', categoryId);
      
      // ✅ Check if category exists
      const category = await SoluationCategory.findByPk(categoryId);
      console.log('📝 Category found:', category ? `YES (${category.name})` : 'NO');
      
      if (!category) {
        throw new Error(`Category not found with ID: ${categoryId}`);
      }

      let imageUrl = null;

      // Upload image to R2 if file exists
      if (file) {
        imageUrl = await R2Service.uploadFile(
          file.buffer,
          file.originalname,
          "subcategories"
        );
      }

      // Generate slug if not provided
      if (!data.slug) {
        data.slug = this.generateSlug(data.name);
      }

      const subcategoryData = {
        name: data.name,
        slug: data.slug,
        categoryId: categoryId,
        description: data.description || null,
        content: data.content || null,
        icon: data.icon || null,
        metaTitle: data.metaTitle || null,
        metaDescription: data.metaDescription || null,
        metaKeywords: data.metaKeywords || null,
        order: data.order ? parseInt(data.order) : 0,
        status: data.status || "active",
      };

      // Handle JSON fields
      if (data.features) {
        subcategoryData.features = typeof data.features === 'string' 
          ? JSON.parse(data.features) 
          : data.features;
      }

      if (data.pricing) {
        subcategoryData.pricing = typeof data.pricing === 'string' 
          ? JSON.parse(data.pricing) 
          : data.pricing;
      }

      // Add image URL if uploaded
      if (imageUrl) subcategoryData.image = imageUrl;

      console.log('📝 Creating subcategory with data:', subcategoryData);

      const subcategory = await Subcategory.create(subcategoryData);
      console.log('✅ Subcategory created:', subcategory.toJSON());

      return await Subcategory.findByPk(subcategory.id, {
        include: [
          {
            model: SoluationCategory,
            as: "category",
            attributes: ["id", "name", "slug"],
          },
        ],
      });
    } catch (error) {
      console.error('❌ Service error:', error);
      throw error;
    }
  }

  /**
   * Get all subcategories with filters
   * ✅ FIXED VERSION
   */
  static async getAllSubcategories(filters = {}) {
    try {
      console.log('🔍 Service: Fetching all subcategories with filters:', filters);
      
      const where = {};

      // Filter by category ID
      if (filters.categoryId) {
        where.categoryId = parseInt(filters.categoryId);
      }

      // Filter by status
      if (filters.status) {
        where.status = filters.status;
      }

      // Search by name or description
      if (filters.search && filters.search.trim() !== '') {
        where[Op.or] = [
          { name: { [Op.like]: `%${filters.search.trim()}%` } },
          { description: { [Op.like]: `%${filters.search.trim()}%` } },
        ];
      }

      console.log('📝 Where clause:', JSON.stringify(where, null, 2));

      // ✅ Get subcategories WITHOUT include first to test
      const subcategories = await Subcategory.findAll({
        where,
        // ✅ Include the category relationship
        include: [
          {
            model: SoluationCategory,
            as: "category",
            attributes: ["id", "name", "slug", "image", "status"],
            required: false, // ✅ This will return subcategories even if category is deleted
          },
        ],
        order: [["order", "ASC"]],
      });

      console.log(`✅ Service: Found ${subcategories.length} subcategories`);
      
      // ✅ Log the first item to verify structure
      if (subcategories.length > 0) {
        console.log('📝 First subcategory:', JSON.stringify(subcategories[0].toJSON(), null, 2));
      }
      
      return subcategories;
    } catch (error) {
      console.error('❌ Service error:', error);
      throw error;
    }
  }

  /**
   * Get subcategory by ID
   */
  static async getSubcategoryById(id) {
    try {
      console.log(`🔍 Service: Fetching subcategory with ID: ${id}`);
      
      const subcategory = await Subcategory.findByPk(id, {
        include: [
          {
            model: SoluationCategory,
            as: "category",
            attributes: ["id", "name", "slug"],
          },
        ],
      });

      if (!subcategory) {
        throw new Error("Subcategory not found");
      }

      console.log('✅ Service: Subcategory found');
      return subcategory;
    } catch (error) {
      console.error('❌ Service error:', error);
      throw error;
    }
  }

  /**
   * Get subcategory by slug
   */
  static async getSubcategoryBySlug(slug) {
    try {
      console.log(`🔍 Service: Fetching subcategory with slug: ${slug}`);
      
      const subcategory = await Subcategory.findOne({
        where: { slug },
        include: [
          {
            model: SoluationCategory,
            as: "category",
            attributes: ["id", "name", "slug"],
          },
        ],
      });

      if (!subcategory) {
        throw new Error("Subcategory not found");
      }

      console.log('✅ Service: Subcategory found');
      return subcategory;
    } catch (error) {
      console.error('❌ Service error:', error);
      throw error;
    }
  }

  /**
   * Update subcategory
   */
  static async updateSubcategory(id, data, file) {
    try {
      console.log(`🔍 Service: Updating subcategory with ID: ${id}`);
      
      const subcategory = await Subcategory.findByPk(id);
      if (!subcategory) {
        throw new Error("Subcategory not found");
      }

      // Check if category exists if categoryId is being updated
      if (data.categoryId) {
        const categoryId = parseInt(data.categoryId);
        const category = await SoluationCategory.findByPk(categoryId);
        if (!category) {
          throw new Error(`Category not found with ID: ${categoryId}`);
        }
      }

      // Handle image upload
      if (file) {
        if (subcategory.image) {
          await R2Service.deleteFile(subcategory.image);
        }
        const imageUrl = await R2Service.uploadFile(
          file.buffer,
          file.originalname,
          "subcategories"
        );
        data.image = imageUrl;
      }

      if (data.name && !data.slug) {
        data.slug = this.generateSlug(data.name);
      }

      const updateData = {
        name: data.name || subcategory.name,
        slug: data.slug || subcategory.slug,
        categoryId: data.categoryId || subcategory.categoryId,
        description: data.description !== undefined ? data.description : subcategory.description,
        content: data.content !== undefined ? data.content : subcategory.content,
        icon: data.icon !== undefined ? data.icon : subcategory.icon,
        image: data.image !== undefined ? data.image : subcategory.image,
        metaTitle: data.metaTitle !== undefined ? data.metaTitle : subcategory.metaTitle,
        metaDescription: data.metaDescription !== undefined ? data.metaDescription : subcategory.metaDescription,
        metaKeywords: data.metaKeywords !== undefined ? data.metaKeywords : subcategory.metaKeywords,
        order: data.order !== undefined ? parseInt(data.order) : subcategory.order,
        status: data.status || subcategory.status,
      };

      if (data.features) {
        updateData.features = typeof data.features === 'string' 
          ? JSON.parse(data.features) 
          : data.features;
      }

      if (data.pricing) {
        updateData.pricing = typeof data.pricing === 'string' 
          ? JSON.parse(data.pricing) 
          : data.pricing;
      }

      await subcategory.update(updateData);

      return await Subcategory.findByPk(id, {
        include: [
          {
            model: SoluationCategory,
            as: "category",
            attributes: ["id", "name", "slug"],
          },
        ],
      });
    } catch (error) {
      console.error('❌ Service error:', error);
      throw error;
    }
  }

  /**
   * Delete subcategory
   */
  static async deleteSubcategory(id) {
    try {
      console.log(`🔍 Service: Deleting subcategory with ID: ${id}`);
      
      const subcategory = await Subcategory.findByPk(id);
      if (!subcategory) {
        throw new Error("Subcategory not found");
      }

      if (subcategory.image) {
        await R2Service.deleteFile(subcategory.image);
      }

      await subcategory.destroy();
      
      return { message: "Subcategory deleted successfully" };
    } catch (error) {
      console.error('❌ Service error:', error);
      throw error;
    }
  }

  /**
   * Toggle subcategory status
   */
  static async toggleStatus(id) {
    try {
      console.log(`🔍 Service: Toggling status for subcategory ID: ${id}`);
      
      const subcategory = await Subcategory.findByPk(id);
      if (!subcategory) {
        throw new Error("Subcategory not found");
      }

      const newStatus = subcategory.status === "active" ? "inactive" : "active";
      await subcategory.update({ status: newStatus });
      
      return subcategory;
    } catch (error) {
      console.error('❌ Service error:', error);
      throw error;
    }
  }

  /**
   * Get subcategories by category slug
   */
  static async getSubcategoriesByCategorySlug(categorySlug) {
    try {
      console.log(`🔍 Service: Fetching subcategories for category: ${categorySlug}`);
      
      const category = await SoluationCategory.findOne({
        where: { slug: categorySlug }
      });

      if (!category) {
        throw new Error("Category not found");
      }

      const subcategories = await Subcategory.findAll({
        where: { 
          categoryId: category.id,
          status: "active" 
        },
        order: [["order", "ASC"]],
      });

      return {
        category,
        subcategories
      };
    } catch (error) {
      console.error('❌ Service error:', error);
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

module.exports = SubcategoryService;