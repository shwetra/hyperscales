const express = require("express");
const router = express.Router();
const faqController = require("../controller/faqController");

// Public routes
router.get("/", faqController.getAll);
router.get("/search", faqController.search);
router.get("/category/:categorySlug", faqController.getByCategory);
router.get("/:id", faqController.getById);

// Admin routes (add authentication middleware)
router.post("/", faqController.create);
router.put("/:id", faqController.update);
router.delete("/:id", faqController.delete);
router.delete("/bulk/delete", faqController.bulkDelete);
router.patch("/:id/status", faqController.updateStatus);

module.exports = router;