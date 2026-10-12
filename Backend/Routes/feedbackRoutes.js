const express = require("express");
const router = express.Router();
const feedbackController = require("../controller/feedbackController");

// ===================== Public Routes =====================
router.post("/", feedbackController.createFeedback);
router.get("/active", feedbackController.getActiveFeedbacks);

// ===================== Admin Routes =====================
router.get("/", feedbackController.getAllFeedbacks);
router.get("/stats", feedbackController.getFeedbackStats);
router.get("/search", feedbackController.searchFeedbacks);
router.get("/:id", feedbackController.getFeedbackById);
// Update routes
router.patch("/:id/status", feedbackController.updateFeedbackStatus);
router.patch("/:id/toggle", feedbackController.toggleFeedbackStatus);
router.patch("/bulk/status", feedbackController.bulkUpdateStatus);
router.put("/:id", feedbackController.updateFeedback);

// Delete routes
router.delete("/:id", feedbackController.deleteFeedback);
router.delete("/bulk/delete", feedbackController.bulkDeleteFeedbacks);

module.exports = router;