const BannerService = require("../services/banner.service");

class BannerController {
  /**
   * Create a new banner
   */
  static async createBanner(req, res) {
    try {
      if (!req.file) {
        return res.status(400).json({
          success: false,
          message: "Image file is required",
        });
      }

      const banner = await BannerService.createBanner(req.body, req.file);

      res.status(201).json({
        success: true,
        message: "Banner created successfully",
        data: banner,
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message || "Failed to create banner",
      });
    }
  }

  /**
   * Get all banners
   */
  static async getAllBanners(req, res) {
    try {
      const banners = await BannerService.getAllBanners();

      res.status(200).json({
        success: true,
        data: banners,
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message || "Failed to fetch banners",
      });
    }
  }

  /**
   * Get active banners
   */
  static async getActiveBanners(req, res) {
    try {
      const banners = await BannerService.getActiveBanners();

      res.status(200).json({
        success: true,
        data: banners,
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message || "Failed to fetch active banners",
      });
    }
  }

  /**
   * Get banner by ID
   */
  static async getBannerById(req, res) {
    try {
      const { id } = req.params;
      const banner = await BannerService.getBannerById(id);

      res.status(200).json({
        success: true,
        data: banner,
      });
    } catch (error) {
      const statusCode = error.message === "Banner not found" ? 404 : 500;
      res.status(statusCode).json({
        success: false,
        message: error.message || "Failed to fetch banner",
      });
    }
  }

  /**
   * Update banner
   */
  static async updateBanner(req, res) {
    try {
      const { id } = req.params;
      const banner = await BannerService.updateBanner(
        id,
        req.body,
        req.file || null
      );

      res.status(200).json({
        success: true,
        message: "Banner updated successfully",
        data: banner,
      });
    } catch (error) {
      const statusCode = error.message === "Banner not found" ? 404 : 500;
      res.status(statusCode).json({
        success: false,
        message: error.message || "Failed to update banner",
      });
    }
  }

  /**
   * Delete banner
   */
  static async deleteBanner(req, res) {
    try {
      const { id } = req.params;
      const result = await BannerService.deleteBanner(id);

      res.status(200).json({
        success: true,
        message: result.message,
      });
    } catch (error) {
      const statusCode = error.message === "Banner not found" ? 404 : 500;
      res.status(statusCode).json({
        success: false,
        message: error.message || "Failed to delete banner",
      });
    }
  }

  /**
   * Toggle banner status
   */
  static async toggleStatus(req, res) {
    try {
      const { id } = req.params;
      const banner = await BannerService.toggleStatus(id);

      res.status(200).json({
        success: true,
        message: `Banner status updated to ${banner.status}`,
        data: banner,
      });
    } catch (error) {
      const statusCode = error.message === "Banner not found" ? 404 : 500;
      res.status(statusCode).json({
        success: false,
        message: error.message || "Failed to toggle banner status",
      });
    }
  }
}

module.exports = BannerController;