const Partner = require("../Models/PartnerModel.js");
const R2Service = require("./r2.service");

class PartnerService {
  /**
   * Create a new partner
   */
  static async createPartner(data, file) {
    try {
      // Upload image to R2
      const imageUrl = await R2Service.uploadFile(
        file.buffer,
        file.originalname,
        "partners"
      );

      const partner = await Partner.create({
        image: imageUrl,
        name: data.name,
        alt: data.alt || data.name,
        website: data.website || null,
        display_order: data.display_order || 0,
        status: data.status || "active",
      });

      return partner;
    } catch (error) {
      console.error("Error creating partner:", error);
      throw new Error("Failed to create partner");
    }
  }

  /**
   * Get all partners
   */
  static async getAllPartners() {
    try {
      const partners = await Partner.findAll({
        order: [
          ["display_order", "ASC"],
          ["createdAt", "DESC"],
        ],
      });
      return partners;
    } catch (error) {
      console.error("Error fetching partners:", error);
      throw new Error("Failed to fetch partners");
    }
  }

  /**
   * Get active partners
   */
  static async getActivePartners() {
    try {
      const partners = await Partner.findAll({
        where: { status: "active" },
        order: [
          ["display_order", "ASC"],
          ["createdAt", "DESC"],
        ],
      });
      return partners;
    } catch (error) {
      console.error("Error fetching active partners:", error);
      throw new Error("Failed to fetch active partners");
    }
  }

  /**
   * Get partner by ID
   */
  static async getPartnerById(id) {
    try {
      const partner = await Partner.findByPk(id);
      if (!partner) {
        throw new Error("Partner not found");
      }
      return partner;
    } catch (error) {
      console.error("Error fetching partner:", error);
      throw new Error("Failed to fetch partner");
    }
  }

  /**
   * Update partner
   */
  static async updatePartner(id, data, file = null) {
    try {
      const partner = await Partner.findByPk(id);
      if (!partner) {
        throw new Error("Partner not found");
      }

      // If new image is uploaded, delete old one and upload new
      if (file) {
        // Delete old image from R2
        await R2Service.deleteFile(partner.image);

        // Upload new image
        const imageUrl = await R2Service.uploadFile(
          file.buffer,
          file.originalname,
          "partners"
        );
        data.image = imageUrl;
      }

      // If alt is not provided but name is updated, use name as alt
      if (data.name && !data.alt) {
        data.alt = data.name;
      }

      await partner.update(data);
      return partner;
    } catch (error) {
      console.error("Error updating partner:", error);
      throw new Error("Failed to update partner");
    }
  }

  /**
   * Delete partner
   */
  static async deletePartner(id) {
    try {
      const partner = await Partner.findByPk(id);
      if (!partner) {
        throw new Error("Partner not found");
      }

      // Delete image from R2
      await R2Service.deleteFile(partner.image);

      await partner.destroy();
      return { message: "Partner deleted successfully" };
    } catch (error) {
      console.error("Error deleting partner:", error);
      throw new Error("Failed to delete partner");
    }
  }

  /**
   * Toggle partner status
   */
  static async toggleStatus(id) {
    try {
      const partner = await Partner.findByPk(id);
      if (!partner) {
        throw new Error("Partner not found");
      }

      const newStatus = partner.status === "active" ? "inactive" : "active";
      await partner.update({ status: newStatus });
      return partner;
    } catch (error) {
      console.error("Error toggling partner status:", error);
      throw new Error("Failed to toggle partner status");
    }
  }

  /**
   * Update partner display order
   */
  static async updateDisplayOrder(id, displayOrder) {
    try {
      const partner = await Partner.findByPk(id);
      if (!partner) {
        throw new Error("Partner not found");
      }

      await partner.update({ display_order: displayOrder });
      return partner;
    } catch (error) {
      console.error("Error updating display order:", error);
      throw new Error("Failed to update display order");
    }
  }

  /**
   * Bulk update display orders
   */
  static async bulkUpdateDisplayOrder(partners) {
    try {
      const updates = partners.map((item) => ({
        id: item.id,
        display_order: item.display_order,
      }));

      // Use Promise.all to update all partners
      const results = await Promise.all(
        updates.map(async ({ id, display_order }) => {
          const partner = await Partner.findByPk(id);
          if (partner) {
            await partner.update({ display_order });
            return { id, success: true };
          }
          return { id, success: false, error: "Partner not found" };
        })
      );

      return results;
    } catch (error) {
      console.error("Error bulk updating display orders:", error);
      throw new Error("Failed to bulk update display orders");
    }
  }
}

module.exports = PartnerService;