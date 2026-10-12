const multer = require("multer");
const path = require("path");

// Configure storage (memory storage for R2)
const storage = multer.memoryStorage();

// File filter - Only for videos
const videoFileFilter = (req, file, cb) => {
  // Allowed video types
  const videoTypes = /mp4|webm|mov|avi|mkv|flv|wmv/;
  const extname = videoTypes.test(path.extname(file.originalname).toLowerCase());
  const mimetype = file.mimetype.startsWith('video/');

  if (mimetype && extname) {
    return cb(null, true);
  } else {
    cb(new Error("Only video files are allowed!"));
  }
};

// Multer upload configuration for videos
const uploadVideo = multer({
  storage: storage,
  limits: {
    fileSize: 50 * 1024 * 1024, // 50MB limit for videos
  },
  fileFilter: videoFileFilter,
});

// Single video upload (field name: 'video')
const uploadSingleVideo = uploadVideo.single("video");

// Multiple videos upload
const uploadMultipleVideos = uploadVideo.array("videos", 5);

module.exports = {
  uploadSingleVideo,
  uploadMultipleVideos,
  uploadVideo,
};