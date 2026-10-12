const ContactService = require("../services/contact.service");

class ContactController {
  /**
   * Submit contact form
   */
  static async submitForm(req, res) {
    try {
      const { name, email, phone, subject, message } = req.body;

      // Validate required fields
      if (!name || !email || !subject || !message) {
        return res.status(400).json({
          success: false,
          message: "Name, email, subject, and message are required",
        });
      }

      // Get IP and user agent
      const ipAddress = req.ip || req.connection.remoteAddress;
      const userAgent = req.headers["user-agent"];

      const contactMessage = await ContactService.createMessage(
        { name, email, phone, subject, message },
        ipAddress,
        userAgent
      );

      res.status(201).json({
        success: true,
        message: "Message sent successfully! We'll get back to you soon.",
        data: contactMessage,
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message || "Failed to send message",
      });
    }
  }

  /**
   * Get all contact messages (Admin)
   */
  static async getAllMessages(req, res) {
    try {
      const { status, email, search } = req.query;
      const messages = await ContactService.getAllMessages({
        status,
        email,
        search,
      });

      const unreadCount = await ContactService.getUnreadCount();

      res.status(200).json({
        success: true,
        count: messages.length,
        unreadCount,
        data: messages,
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message || "Failed to fetch messages",
      });
    }
  }

  /**
   * Get message by ID (Admin)
   */
  static async getMessageById(req, res) {
    try {
      const { id } = req.params;
      const message = await ContactService.getMessageById(id);

      // Mark as read if unread
      if (message.status === "unread") {
        await ContactService.updateStatus(id, "read");
        message.status = "read";
      }

      res.status(200).json({
        success: true,
        data: message,
      });
    } catch (error) {
      const statusCode = error.message === "Message not found" ? 404 : 500;
      res.status(statusCode).json({
        success: false,
        message: error.message || "Failed to fetch message",
      });
    }
  }

  /**
   * Update message status (Admin)
   */
  static async updateStatus(req, res) {
    try {
      const { id } = req.params;
      const { status } = req.body;

      if (!["unread", "read", "replied", "archived"].includes(status)) {
        return res.status(400).json({
          success: false,
          message: "Invalid status value",
        });
      }

      const message = await ContactService.updateStatus(id, status);

      res.status(200).json({
        success: true,
        message: "Status updated successfully",
        data: message,
      });
    } catch (error) {
      const statusCode = error.message === "Message not found" ? 404 : 500;
      res.status(statusCode).json({
        success: false,
        message: error.message || "Failed to update status",
      });
    }
  }

  /**
   * Reply to message (Admin)
   */
  static async replyMessage(req, res) {
    try {
      const { id } = req.params;
      const { replyMessage } = req.body;

      if (!replyMessage) {
        return res.status(400).json({
          success: false,
          message: "Reply message is required",
        });
      }

      const message = await ContactService.replyMessage(id, replyMessage);

      res.status(200).json({
        success: true,
        message: "Reply sent successfully",
        data: message,
      });
    } catch (error) {
      const statusCode = error.message === "Message not found" ? 404 : 500;
      res.status(statusCode).json({
        success: false,
        message: error.message || "Failed to send reply",
      });
    }
  }

  /**
   * Delete message (Admin)
   */
  static async deleteMessage(req, res) {
    try {
      const { id } = req.params;
      const result = await ContactService.deleteMessage(id);

      res.status(200).json({
        success: true,
        message: result.message,
      });
    } catch (error) {
      const statusCode = error.message === "Message not found" ? 404 : 500;
      res.status(statusCode).json({
        success: false,
        message: error.message || "Failed to delete message",
      });
    }
  }

  /**
   * Bulk delete messages (Admin)
   */
  static async bulkDeleteMessages(req, res) {
    try {
      const { ids } = req.body;

      if (!ids || !Array.isArray(ids) || ids.length === 0) {
        return res.status(400).json({
          success: false,
          message: "Please provide an array of message IDs",
        });
      }

      const result = await ContactService.bulkDeleteMessages(ids);

      res.status(200).json({
        success: true,
        message: `${result.deletedCount} messages deleted successfully`,
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message || "Failed to delete messages",
      });
    }
  }

  /**
   * Get contact page details
   */
  static async getContactPage(req, res) {
    try {
      const contactPage = await ContactService.getContactPage();

      res.status(200).json({
        success: true,
        data: contactPage,
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message || "Failed to fetch contact page",
      });
    }
  }

  /**
   * Update contact page details (Admin)
   */
  static async updateContactPage(req, res) {
    try {
      const contactPage = await ContactService.updateContactPage(req.body);

      res.status(200).json({
        success: true,
        message: "Contact page updated successfully",
        data: contactPage,
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message || "Failed to update contact page",
      });
    }
  }
}

module.exports = ContactController;