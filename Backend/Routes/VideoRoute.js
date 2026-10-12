const express = require("express");
const router = express.Router();
const VideoController = require("../controller/VideoController");
const { uploadSingleVideo } = require("../middleware/uploadVideo"); // New video upload

// Public routes
router.get("/active", VideoController.getActiveVideos);

// Protected routes
router.get("/", VideoController.getAllVideos);
router.get("/:id", VideoController.getVideoById);
router.post("/", uploadSingleVideo, VideoController.createVideo); // Uses video upload
router.put("/:id", uploadSingleVideo, VideoController.updateVideo); // Uses video upload
    router.get("/name/:name", VideoController.getVideoByName);
router.delete("/:id", VideoController.deleteVideo);
router.patch("/:id/toggle-status", VideoController.toggleStatus);
router.patch("/:id/status", VideoController.updateStatus);
router.post("/seed", VideoController.seedDummyVideos);

module.exports = router;