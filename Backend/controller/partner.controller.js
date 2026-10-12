const PartnerService = require("../services/partner.service");

class PartnerController {
  /**
   * Create a new partner
   */
  static async createPartner(req, res) {
    try {
      if (!req.file) {
        return res.status(400).json({
          success: false,
          message: "Image file is required",
        });
      }

      const partner = await PartnerService.createPartner(req.body, req.file);

      res.status(201).json({
        success: true,
        message: "Partner created successfully",
        data: partner,
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message || "Failed to create partner",
      });
    }
  }

  /**
   * Get all partners
   */
  static async getAllPartners(req, res) {
    try {
      const partners = await PartnerService.getAllPartners();

      res.status(200).json({
        success: true,
        data: partners,
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message || "Failed to fetch partners",
      });
    }
  }

  /**
   * Get active partners
   */
  static async getActivePartners(req, res) {
    try {
      const partners = await PartnerService.getActivePartners();

      res.status(200).json({
        success: true,
        data: partners,
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message || "Failed to fetch active partners",
      });
    }
  }

  /**
   * Get partner by ID
   */
  static async getPartnerById(req, res) {
    try {
      const { id } = req.params;
      const partner = await PartnerService.getPartnerById(id);

      res.status(200).json({
        success: true,
        data: partner,
      });
    } catch (error) {
      const statusCode = error.message === "Partner not found" ? 404 : 500;
      res.status(statusCode).json({
        success: false,
        message: error.message || "Failed to fetch partner",
      });
    }
  }

  /**
   * Update partner
   */
  static async updatePartner(req, res) {
    try {
      const { id } = req.params;
      const partner = await PartnerService.updatePartner(
        id,
        req.body,
        req.file || null
      );

      res.status(200).json({
        success: true,
        message: "Partner updated successfully",
        data: partner,
      });
    } catch (error) {
      const statusCode = error.message === "Partner not found" ? 404 : 500;
      res.status(statusCode).json({
        success: false,
        message: error.message || "Failed to update partner",
      });
    }
  }

  /**
   * Delete partner
   */
  static async deletePartner(req, res) {
    try {
      const { id } = req.params;
      const result = await PartnerService.deletePartner(id);

      res.status(200).json({
        success: true,
        message: result.message,
      });
    } catch (error) {
      const statusCode = error.message === "Partner not found" ? 404 : 500;
      res.status(statusCode).json({
        success: false,
        message: error.message || "Failed to delete partner",
      });
    }
  }

  /**
   * Toggle partner status
   */
  static async toggleStatus(req, res) {
    try {
      const { id } = req.params;
      const partner = await PartnerService.toggleStatus(id);

      res.status(200).json({
        success: true,
        message: `Partner status updated to ${partner.status}`,
        data: partner,
      });
    } catch (error) {
      const statusCode = error.message === "Partner not found" ? 404 : 500;
      res.status(statusCode).json({
        success: false,
        message: error.message || "Failed to toggle partner status",
      });
    }
  }

  /**
   * Update partner display order
   */
  static async updateDisplayOrder(req, res) {
    try {
      const { id } = req.params;
      const { display_order } = req.body;

      if (display_order === undefined) {
        return res.status(400).json({
          success: false,
          message: "display_order is required",
        });
      }

      const partner = await PartnerService.updateDisplayOrder(id, display_order);

      res.status(200).json({
        success: true,
        message: "Partner display order updated successfully",
        data: partner,
      });
    } catch (error) {
      const statusCode = error.message === "Partner not found" ? 404 : 500;
      res.status(statusCode).json({
        success: false,
        message: error.message || "Failed to update display order",
      });
    }
  }

  /**
   * Bulk update display order
   */
  static async bulkUpdateDisplayOrder(req, res) {
    try {
      const { partners } = req.body;

      if (!partners || !Array.isArray(partners)) {
        return res.status(400).json({
          success: false,
          message: "Partners array is required",
        });
      }

      const result = await PartnerService.bulkUpdateDisplayOrder(partners);

      res.status(200).json({
        success: true,
        message: "Partner display orders updated successfully",
        data: result,
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message || "Failed to update display orders",
      });
    }
  }
}

module.exports = PartnerController;