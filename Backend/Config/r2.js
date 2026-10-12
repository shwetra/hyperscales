const { S3Client } = require("@aws-sdk/client-s3");
require("dotenv").config();

// Log the configuration (remove in production)
console.log("R2 Config:", {
  endpoint: process.env.R2_ENDPOINT,
  bucket: process.env.R2_BUCKET_NAME,
  // Don't log credentials
});

const r2Client = new S3Client({
  region: "auto",
  endpoint: process.env.R2_ENDPOINT,
  credentials: {
    accessKeyId: process.env.R2_ACCESS_KEY_ID,
    secretAccessKey: process.env.R2_SECRET_ACCESS_KEY,
  },
  // Important: Add these for R2 compatibility
  forcePathStyle: true,
  tls: true,
});

module.exports = r2Client;