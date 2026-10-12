const { Contact, ContactPage } = require("../models");
const { Op } = require("sequelize");

class ContactService {
  /**
   * Create a new contact message
   */
  static async createMessage(data, ipAddress = null, userAgent = null) {
    try {
      const contactData = {
        ...data,
        ipAddress,
        userAgent,
      };

      const message = await Contact.create(contactData);
      return message;
    } catch (error) {
      throw error;
    }
  }

  /**
   * Get all contact messages
   */
  static async getAllMessages(filters = {}) {
    try {
      const where = {};

      if (filters.status) {
        where.status = filters.status;
      }

      if (filters.email) {
        where.email = { [Op.like]: `%${filters.email}%` };
      }

      if (filters.search) {
        where[Op.or] = [
          { name: { [Op.like]: `%${filters.search}%` } },
          { email: { [Op.like]: `%${filters.search}%` } },
          { subject: { [Op.like]: `%${filters.search}%` } },
          { message: { [Op.like]: `%${filters.search}%` } },
        ];
      }

      const messages = await Contact.findAll({
        where,
        order: [["createdAt", "DESC"]],
      });

      return messages;
    } catch (error) {
      throw error;
    }
  }

  /**
   * Get message by ID
   */
  static async getMessageById(id) {
    try {
      const message = await Contact.findByPk(id);
      if (!message) {
        throw new Error("Message not found");
      }
      return message;
    } catch (error) {
      throw error;
    }
  }

  /**
   * Update message status
   */
  static async updateStatus(id, status) {
    try {
      const message = await Contact.findByPk(id);
      if (!message) {
        throw new Error("Message not found");
      }

      await message.update({ status });
      return message;
    } catch (error) {
      throw error;
    }
  }

  /**
   * Reply to message
   */
  static async replyMessage(id, replyMessage) {
    try {
      const message = await Contact.findByPk(id);
      if (!message) {
        throw new Error("Message not found");
      }

      await message.update({
        status: "replied",
        replyMessage,
        repliedAt: new Date(),
      });

      return message;
    } catch (error) {
      throw error;
    }
  }

  /**
   * Get unread messages count
   */
  static async getUnreadCount() {
    try {
      const count = await Contact.count({
        where: { status: "unread" },
      });
      return count;
    } catch (error) {
      throw error;
    }
  }

  /**
   * Delete message
   */
  static async deleteMessage(id) {
    try {
      const message = await Contact.findByPk(id);
      if (!message) {
        throw new Error("Message not found");
      }

      await message.destroy();
      return { message: "Message deleted successfully" };
    } catch (error) {
      throw error;
    }
  }

  /**
   * Bulk delete messages
   */
  static async bulkDeleteMessages(ids) {
    try {
      const deleted = await Contact.destroy({
        where: {
          id: ids,
        },
      });
      return { deletedCount: deleted };
    } catch (error) {
      throw error;
    }
  }

  /**
   * Get contact page details
   */
  static async getContactPage() {
    try {
      let contactPage = await ContactPage.findOne({
        where: { status: "active" },
      });

      // If no contact page exists, create default one
      if (!contactPage) {
        contactPage = await ContactPage.create({
          emails: ["sayhello@xhosting.com", "support@xhosting.com"],
          phoneNumbers: ["+1 (555) 123-4567"],
          addresses: [
            "1454 Street, North Valley, San Francisco, California 456 Park Avenue, Suite 200, New York, NY 10001",
          ],
          socialLinks: [
            {
              name: "Facebook",
              url: "https://facebook.com/xhosting",
              icon: "bi bi-facebook",
            },
            {
              name: "Twitter",
              url: "https://twitter.com/xhosting",
              icon: "bi bi-twitter",
            },
            {
              name: "LinkedIn",
              url: "https://linkedin.com/company/xhosting",
              icon: "bi bi-linkedin",
            },
            {
              name: "Instagram",
              url: "https://instagram.com/xhosting",
              icon: "bi bi-instagram",
            },
          ],
        });
      }

      return contactPage;
    } catch (error) {
      throw error;
    }
  }

  /**
   * Update contact page details
   */
  static async updateContactPage(data) {
    try {
      let contactPage = await ContactPage.findOne({
        where: { status: "active" },
      });

      if (!contactPage) {
        // Create new if doesn't exist
        contactPage = await ContactPage.create(data);
      } else {
        // Update existing
        await contactPage.update(data);
      }

      return contactPage;
    } catch (error) {
      throw error;
    }
  }
}

module.exports = ContactService;