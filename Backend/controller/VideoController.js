const VideoService = require("../services/VideoService");

class VideoController {
  /**
   * Create a new video
   */
  static async createVideo(req, res) {
    try {
      if (!req.file) {
        return res.status(400).json({
          success: false,
          message: "Video file is required",
        });
      }

      const video = await VideoService.createVideo(req.body, req.file);

      res.status(201).json({
        success: true,
        message: "Video created successfully",
        data: video,
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message || "Failed to create video",
      });
    }
  }

  /**
   * Get all videos
   */
  static async getAllVideos(req, res) {
    try {
      const videos = await VideoService.getAllVideos();

      res.status(200).json({
        success: true,
        data: videos,
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message || "Failed to fetch videos",
      });
    }
  }

  /**
   * Get active videos
   */
  static async getActiveVideos(req, res) {
    try {
      const videos = await VideoService.getActiveVideos();

      res.status(200).json({
        success: true,
        data: videos,
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message || "Failed to fetch active videos",
      });
    }
  }

  /**
   * Get video by ID
   */
  static async getVideoById(req, res) {
    try {
      const { id } = req.params;
      const video = await VideoService.getVideoById(id);

      res.status(200).json({
        success: true,
        data: video,
      });
    } catch (error) {
      const statusCode = error.message === "Video not found" ? 404 : 500;
      res.status(statusCode).json({
        success: false,
        message: error.message || "Failed to fetch video",
      });
    }
  }





  /**
 * Get video by name
 */
static async getVideoByName(req, res) {
  try {
    const { name } = req.params;
    const video = await VideoService.getVideoByName(name);

    res.status(200).json({
      success: true,
      data: video,
    });
  } catch (error) {
    const statusCode = error.message === "Video not found" ? 404 : 500;
    res.status(statusCode).json({
      success: false,
      message: error.message || "Failed to fetch video",
    });
  }
}

  /**
   * Update video
   * Name cannot be changed, only video file and status can be updated
   */
static async updateVideo(req, res) {
  try {
    const { id } = req.params;
    
    // Get existing video first to check current name
    const existingVideo = await VideoService.getVideoById(id);
    
    // Check if trying to change name (compare with existing name)
    if (req.body.name && req.body.name !== existingVideo.name) {
      return res.status(400).json({
        success: false,
        message: "Video name cannot be changed",
      });
    }

    const video = await VideoService.updateVideo(
      id,
      req.body,
      req.file || null
    );

    res.status(200).json({
      success: true,
      message: "Video updated successfully",
      data: video,
    });
  } catch (error) {
    const statusCode = error.message === "Video not found" ? 404 : 500;
    res.status(statusCode).json({
      success: false,
      message: error.message || "Failed to update video",
    });
  }
}

  /**
   * Delete video
   */
  static async deleteVideo(req, res) {
    try {
      const { id } = req.params;
      const result = await VideoService.deleteVideo(id);

      res.status(200).json({
        success: true,
        message: result.message,
      });
    } catch (error) {
      const statusCode = error.message === "Video not found" ? 404 : 500;
      res.status(statusCode).json({
        success: false,
        message: error.message || "Failed to delete video",
      });
    }
  }

  /**
   * Toggle video status (active/inactive)
   */
  static async toggleStatus(req, res) {
    try {
      const { id } = req.params;
      const video = await VideoService.toggleStatus(id);

      res.status(200).json({
        success: true,
        message: `Video status updated to ${video.status}`,
        data: video,
      });
    } catch (error) {
      const statusCode = error.message === "Video not found" ? 404 : 500;
      res.status(statusCode).json({
        success: false,
        message: error.message || "Failed to toggle video status",
      });
    }
  }

  /**
   * Update status only (without file)
   */
  static async updateStatus(req, res) {
    try {
      const { id } = req.params;
      const { status } = req.body;

      if (!status) {
        return res.status(400).json({
          success: false,
          message: "Status is required",
        });
      }

      if (!['active', 'inactive'].includes(status)) {
        return res.status(400).json({
          success: false,
          message: "Status must be 'active' or 'inactive'",
        });
      }

      const video = await VideoService.updateStatus(id, status);

      res.status(200).json({
        success: true,
        message: `Video status updated to ${status}`,
        data: video,
      });
    } catch (error) {
      const statusCode = error.message === "Video not found" ? 404 : 500;
      res.status(statusCode).json({
        success: false,
        message: error.message || "Failed to update video status",
      });
    }
  }

  /**
   * Seed dummy videos (for initial setup)
   */
  static async seedDummyVideos(req, res) {
    try {
      const videos = await VideoService.seedDummyVideos();

      res.status(201).json({
        success: true,
        message: "Dummy videos seeded successfully",
        data: videos,
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message || "Failed to seed dummy videos",
      });
    }
  }
}

module.exports = VideoController;