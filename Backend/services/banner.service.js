const Banner = require("../Models/BannerModels.js");
const R2Service = require("./r2.service");

class BannerService {
  /**
   * Create a new banner
   */
  static async createBanner(data, file) {
    try {
      // Upload image to R2
      const imageUrl = await R2Service.uploadFile(
        file.buffer,
        file.originalname,
        "banners"
      );

      const banner = await Banner.create({
        image: imageUrl,
        alt: data.alt,
        status: data.status || "active",
      });

      return banner;
    } catch (error) {
      console.error("Error creating banner:", error);
      throw new Error("Failed to create banner");
    }
  }

  /**
   * Get all banners
   */
  static async getAllBanners() {
    try {
      const banners = await Banner.findAll({
        order: [["createdAt", "DESC"]],
      });
      return banners;
    } catch (error) {
      console.error("Error fetching banners:", error);
      throw new Error("Failed to fetch banners");
    }
  }

  /**
   * Get active banners
   */
  static async getActiveBanners() {
    try {
      const banners = await Banner.findAll({
        where: { status: "active" },
        order: [["createdAt", "DESC"]],
      });
      return banners;
    } catch (error) {
      console.error("Error fetching active banners:", error);
      throw new Error("Failed to fetch active banners");
    }
  }

  /**
   * Get banner by ID
   */
  static async getBannerById(id) {
    try {
      const banner = await Banner.findByPk(id);
      if (!banner) {
        throw new Error("Banner not found");
      }
      return banner;
    } catch (error) {
      console.error("Error fetching banner:", error);
      throw new Error("Failed to fetch banner");
    }
  }

  /**
   * Update banner
   */
  static async updateBanner(id, data, file = null) {
    try {
      const banner = await Banner.findByPk(id);
      if (!banner) {
        throw new Error("Banner not found");
      }

      // If new image is uploaded, delete old one and upload new
      if (file) {
        // Delete old image from R2
        await R2Service.deleteFile(banner.image);

        // Upload new image
        const imageUrl = await R2Service.uploadFile(
          file.buffer,
          file.originalname,
          "banners"
        );
        data.image = imageUrl;
      }

      await banner.update(data);
      return banner;
    } catch (error) {
      console.error("Error updating banner:", error);
      throw new Error("Failed to update banner");
    }
  }

  /**
   * Delete banner
   */
  static async deleteBanner(id) {
    try {
      const banner = await Banner.findByPk(id);
      if (!banner) {
        throw new Error("Banner not found");
      }

      // Delete image from R2
      await R2Service.deleteFile(banner.image);

      await banner.destroy();
      return { message: "Banner deleted successfully" };
    } catch (error) {
      console.error("Error deleting banner:", error);
      throw new Error("Failed to delete banner");
    }
  }

  /**
   * Toggle banner status
   */
  static async toggleStatus(id) {
    try {
      const banner = await Banner.findByPk(id);
      if (!banner) {
        throw new Error("Banner not found");
      }

      const newStatus = banner.status === "active" ? "inactive" : "active";
      await banner.update({ status: newStatus });
      return banner;
    } catch (error) {
      console.error("Error toggling banner status:", error);
      throw new Error("Failed to toggle banner status");
    }
  }
}

module.exports = BannerService;