const { Subcategory, SoluationCategory } = require("../Models");
const SubcategoryService = require("../services/subcategorysoluationservice");

class SubcategoryController {
 
  static async createSubcategory(req, res) {
    try {
      console.log('📝 ===== CREATE SUBCATEGORY =====');
      console.log('📝 Body:', req.body);
      console.log('📎 File:', req.file ? 'File present' : 'No file');

      // Parse categoryId to number
      if (req.body.categoryId) {
        req.body.categoryId = parseInt(req.body.categoryId);
      }

      const subcategory = await SubcategoryService.createSubcategory(req.body, req.file || null);

      res.status(201).json({
        success: true,
        message: "Subcategory created successfully",
        data: subcategory,
      });
    } catch (error) {
      console.error('❌ Create subcategory error:', error);
      
      if (error.message.includes('Category not found')) {
        return res.status(404).json({
          success: false,
          message: error.message,
        });
      }
      
      res.status(500).json({
        success: false,
        message: error.message || "Failed to create subcategory",
      });
    }
  }

  
  static async getAllSubcategories(req, res) {
    try {
      console.log('📡 ===== CONTROLLER: getAllSubcategories CALLED =====');
      console.log('📝 Query params:', req.query);
      
      const filters = {
        categoryId: req.query.categoryId,
        status: req.query.status,
        search: req.query.search,
      };

      // Remove undefined filters
      Object.keys(filters).forEach(key => {
        if (filters[key] === undefined || filters[key] === '') {
          delete filters[key];
        }
      });

      console.log('📝 Filters being sent to service:', filters);

      // ✅ Get data from service
      const subcategories = await SubcategoryService.getAllSubcategories(filters);
      
      console.log(`✅ Controller received ${subcategories.length} subcategories`);
      console.log('📝 Data type:', Array.isArray(subcategories) ? 'Array' : typeof subcategories);
      
      // ✅ IMPORTANT: Send the response back to client
      return res.status(200).json({
        success: true,
        count: subcategories.length,
        data: subcategories,
      });
      
    } catch (error) {
      console.error('❌ Controller error:', error);
      console.error('❌ Stack:', error.stack);
      
      // ✅ Send error response
      return res.status(500).json({
        success: false,
        message: error.message || "Failed to fetch subcategories",
      });
    }
  }




  /**
   * Get active subcategories (for frontend)
   */
  static async getActiveSubcategories(req, res) {
    try {
      console.log('📡 GET /subcategories/active - Fetching active subcategories...');
      
      const subcategories = await SubcategoryService.getActiveSubcategories();

      console.log(`✅ Found ${subcategories.length} active subcategories`);

      res.status(200).json({
        success: true,
        count: subcategories.length,
        data: subcategories,
      });
    } catch (error) {
      console.error('❌ Error fetching active subcategories:', error);
      res.status(500).json({
        success: false,
        message: error.message || "Failed to fetch active subcategories",
      });
    }
  }

  /**
   * Get subcategory by ID
   */
  static async getSubcategoryById(req, res) {
    try {
      const { id } = req.params;
      console.log(`📡 GET /subcategories/${id} - Fetching subcategory...`);

      const subcategory = await SubcategoryService.getSubcategoryById(id);

      res.status(200).json({
        success: true,
        data: subcategory,
      });
    } catch (error) {
      console.error('❌ Error fetching subcategory:', error);
      const statusCode = error.message === "Subcategory not found" ? 404 : 500;
      res.status(statusCode).json({
        success: false,
        message: error.message || "Failed to fetch subcategory",
      });
    }
  }

  /**
   * Get subcategory by slug
   */
  static async getSubcategoryBySlug(req, res) {
    try {
      const { slug } = req.params;
      console.log(`📡 GET /subcategories/slug/${slug} - Fetching subcategory...`);

      const subcategory = await SubcategoryService.getSubcategoryBySlug(slug);

      res.status(200).json({
        success: true,
        data: subcategory,
      });
    } catch (error) {
      console.error('❌ Error fetching subcategory:', error);
      const statusCode = error.message === "Subcategory not found" ? 404 : 500;
      res.status(statusCode).json({
        success: false,
        message: error.message || "Failed to fetch subcategory",
      });
    }
  }

  /**
   * Get subcategories by category slug
   */
  static async getSubcategoriesByCategorySlug(req, res) {
    try {
      const { slug } = req.params;
      console.log(`📡 GET /subcategories/category/${slug} - Fetching subcategories...`);
      
      const result = await SubcategoryService.getSubcategoriesByCategorySlug(slug);

      res.status(200).json({
        success: true,
        data: result,
      });
    } catch (error) {
      console.error('❌ Error fetching subcategories:', error);
      const statusCode = error.message === "Category not found" ? 404 : 500;
      res.status(statusCode).json({
        success: false,
        message: error.message || "Failed to fetch subcategories",
      });
    }
  }

  /**
   * Update subcategory
   */
  static async updateSubcategory(req, res) {
    try {
      const { id } = req.params;
      console.log(`📝 PUT /subcategories/${id} - Updating subcategory...`);
      console.log('📝 Data:', req.body);
      console.log('📎 File:', req.file ? 'File present' : 'No file');

      // Parse categoryId to number if present
      if (req.body.categoryId) {
        req.body.categoryId = parseInt(req.body.categoryId);
      }

      const subcategory = await SubcategoryService.updateSubcategory(
        id,
        req.body,
        req.file || null
      );

      res.status(200).json({
        success: true,
        message: "Subcategory updated successfully",
        data: subcategory,
      });
    } catch (error) {
      console.error('❌ Error updating subcategory:', error);
      const statusCode = error.message === "Subcategory not found" ? 404 : 500;
      res.status(statusCode).json({
        success: false,
        message: error.message || "Failed to update subcategory",
      });
    }
  }

  /**
   * Delete subcategory
   */
  static async deleteSubcategory(req, res) {
    try {
      const { id } = req.params;
      console.log(`🗑️ DELETE /subcategories/${id} - Deleting subcategory...`);

      const result = await SubcategoryService.deleteSubcategory(id);

      res.status(200).json({
        success: true,
        message: result.message,
      });
    } catch (error) {
      console.error('❌ Error deleting subcategory:', error);
      const statusCode = error.message === "Subcategory not found" ? 404 : 500;
      res.status(statusCode).json({
        success: false,
        message: error.message || "Failed to delete subcategory",
      });
    }
  }

  /**
   * Toggle subcategory status
   */
  static async toggleStatus(req, res) {
    try {
      const { id } = req.params;
      console.log(`🔄 PATCH /subcategories/${id}/toggle-status - Toggling status...`);

      const subcategory = await SubcategoryService.toggleStatus(id);

      res.status(200).json({
        success: true,
        message: `Subcategory status updated to ${subcategory.status}`,
        data: subcategory,
      });
    } catch (error) {
      console.error('❌ Error toggling status:', error);
      const statusCode = error.message === "Subcategory not found" ? 404 : 500;
      res.status(statusCode).json({
        success: false,
        message: error.message || "Failed to toggle subcategory status",
      });
    }
  }
}

module.exports = SubcategoryController;