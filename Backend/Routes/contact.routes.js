const express = require("express");
const router = express.Router();
const ContactController = require("../controller/contact.controller");

// Public routes
router.post("/submit", ContactController.submitForm);
router.get("/page", ContactController.getContactPage);

// Admin routes (add authentication middleware)
router.get("/messages", ContactController.getAllMessages);
router.get("/messages/:id", ContactController.getMessageById);
router.patch("/messages/:id/status", ContactController.updateStatus);
router.post("/messages/:id/reply", ContactController.replyMessage);
router.delete("/messages/:id", ContactController.deleteMessage);
router.post("/messages/bulk-delete", ContactController.bulkDeleteMessages);
router.put("/page", ContactController.updateContactPage);

module.exports = router;