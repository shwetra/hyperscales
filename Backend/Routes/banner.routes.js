const express = require("express");
const router = express.Router();
const BannerController = require("../controller/banner.controller");
const { uploadSingle } = require("../middleware/upload");

// Public routes (no auth required)
router.get("/active", BannerController.getActiveBanners);
// Protected routes (add your auth middleware if needed)
router.get("/", BannerController.getAllBanners);
router.get("/:id", BannerController.getBannerById);
router.post("/", uploadSingle, BannerController.createBanner);
router.put("/:id", uploadSingle, BannerController.updateBanner);
router.delete("/:id", BannerController.deleteBanner);
router.patch("/:id/toggle-status", BannerController.toggleStatus);

module.exports = router;    