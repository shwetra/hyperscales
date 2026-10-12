const Video = require("../Models/HostingVideoBannerModel.js");
const R2Service = require("../services/r2.service.js");

class VideoService {
  
  static async createVideo(data, file = null) {
    try {
      let videoUrl = data.video;
      if (file) {
        videoUrl = await R2Service.uploadFile(
          file.buffer,
          file.originalname,
          "videos" 
        );
      }

      const video = await Video.create({
        video: videoUrl,
        name: data.name,
        status: data.status || "active",
      });

      return video;
    } catch (error) {
      console.error("Error creating video:", error);
      throw new Error("Failed to create video");
    }
  }

  /**
   * Get all videos
   */
  static async getAllVideos() {
    try {
      const videos = await Video.findAll({
        order: [["createdAt", "DESC"]],
      });
      return videos;
    } catch (error) {
      console.error("Error fetching videos:", error);
      throw new Error("Failed to fetch videos");
    }
  }

  /**
   * Get active videos only
   */
  static async getActiveVideos() {
    try {
      const videos = await Video.findAll({
        where: { status: "active" },
        order: [["createdAt", "DESC"]],
        attributes: ['id', 'video', 'name', 'status']
      });
      return videos;
    } catch (error) {
      console.error("Error fetching active videos:", error);
      throw new Error("Failed to fetch active videos");
    }
  }

  /**
   * Get video by ID
   */
  static async getVideoById(id) {
    try {
      const video = await Video.findByPk(id);
      if (!video) {
        throw new Error("Video not found");
      }
      return video;
    } catch (error) {
      console.error("Error fetching video:", error);
      throw new Error("Failed to fetch video");
    }
  }

  /**
   * Update video file only (name cannot be changed)
   */
  static async updateVideo(id, data, file = null) {
    try {
      const video = await Video.findByPk(id);
      if (!video) {
        throw new Error("Video not found");
      }

      // Prevent name change
      if (data.name && data.name !== video.name) {
        throw new Error("Video name cannot be changed");
      }

      // If new video file is uploaded, delete old one and upload new
      if (file) {
        // Delete old video from R2
        await R2Service.deleteFile(video.video);

        // Upload new video
        const videoUrl = await R2Service.uploadFile(
          file.buffer,
          file.originalname,
          "videos"
        );
        data.video = videoUrl;
      }

      // Only update allowed fields
      const updateData = {};
      if (data.video) updateData.video = data.video;
      if (data.status) updateData.status = data.status;

      await video.update(updateData);
      return video;
    } catch (error) {
      console.error("Error updating video:", error);
      throw new Error(error.message || "Failed to update video");
    }
  }

  /**
   * Update video status only
   */
  static async updateStatus(id, status) {
    try {
      const video = await Video.findByPk(id);
      if (!video) {
        throw new Error("Video not found");
      }

      if (!['active', 'inactive'].includes(status)) {
        throw new Error("Status must be 'active' or 'inactive'");
      }

      await video.update({ status });
      return video;
    } catch (error) {
      console.error("Error updating video status:", error);
      throw new Error("Failed to update video status");
    }
  }

  /**
   * Toggle video status (active <-> inactive)
   */
  static async toggleStatus(id) {
    try {
      const video = await Video.findByPk(id);
      if (!video) {
        throw new Error("Video not found");
      }

      const newStatus = video.status === "active" ? "inactive" : "active";
      await video.update({ status: newStatus });
      return video;
    } catch (error) {
      console.error("Error toggling video status:", error);
      throw new Error("Failed to toggle video status");
    }
  }

  /**
   * Delete video (only if absolutely needed - not recommended)
   */
  static async deleteVideo(id) {
    try {
      const video = await Video.findByPk(id);
      if (!video) {
        throw new Error("Video not found");
      }

      // Delete video from R2
      await R2Service.deleteFile(video.video);

      await video.destroy();
      return { message: "Video deleted successfully" };
    } catch (error) {
      console.error("Error deleting video:", error);
      throw new Error("Failed to delete video");
    }
  }




  /**
 * Get video by name
 */
static async getVideoByName(name) {
  try {
    const video = await Video.findOne({
      where: { name: name }
    });
    
    if (!video) {
      throw new Error("Video not found");
    }
    
    return video;
  } catch (error) {
    console.error("Error fetching video by name:", error);
    throw new Error(error.message || "Failed to fetch video");
  }
}

  /**
   * Seed dummy videos for all hosting types
   */
  static async seedDummyVideos() {
    try {
      const dummyVideos = [
        {
          video: `${process.env.R2_PUBLIC_URL}/videos/webhosting-intro.mp4`,
          name: "Web Hosting Intro Video",
          status: "active"
        },
        {
          video: `${process.env.R2_PUBLIC_URL}/videos/vps-promo.mp4`,
          name: "VPS Promotional Video",
          status: "active"
        },
        {
          video: `${process.env.R2_PUBLIC_URL}/videos/dedicated-tutorial.mp4`,
          name: "Dedicated Server Tutorial",
          status: "active"
        },
        {
          video: `${process.env.R2_PUBLIC_URL}/videos/cloud-demo.mp4`,
          name: "Cloud Hosting Demo",
          status: "inactive"
        }
      ];

      const createdVideos = [];
      for (const videoData of dummyVideos) {
        const [video, created] = await Video.findOrCreate({
          where: { name: videoData.name },
          defaults: videoData
        });
        createdVideos.push(video);
        if (created) {
          console.log(`✅ Video created: ${videoData.name}`);
        } else {
          console.log(`ℹ️ Video already exists: ${videoData.name}`);
        }
      }

      return createdVideos;
    } catch (error) {
      console.error("Error seeding dummy videos:", error);
      throw new Error("Failed to seed dummy videos");
    }
  }
}

module.exports = VideoService;