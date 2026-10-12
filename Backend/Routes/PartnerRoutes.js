const express = require("express");
const router = express.Router();
const PartnerController = require("../controller/partner.controller");
const { uploadSingle } = require("../middleware/upload");

// Public routes (no auth required)
router.get("/active", PartnerController.getActivePartners);

// Protected routes (add your auth middleware if needed)
router.get("/", PartnerController.getAllPartners);
router.get("/:id", PartnerController.getPartnerById);
router.post("/", uploadSingle, PartnerController.createPartner);
router.put("/:id", uploadSingle, PartnerController.updatePartner);
router.delete("/:id", PartnerController.deletePartner);
router.patch("/:id/toggle-status", PartnerController.toggleStatus);

// Additional routes for display order management
router.patch("/:id/order", PartnerController.updateDisplayOrder);
router.patch("/bulk-order", PartnerController.bulkUpdateDisplayOrder);

module.exports = router;