// const { PutObjectCommand, DeleteObjectCommand } = require("@aws-sdk/client-s3");
// const r2Client = require("../Config/r2");
// const { v4: uuidv4 } = require("uuid");
// const path = require("path");

// class R2Service {
//   static async uploadFile(fileBuffer, originalName, folder = "banners") {
//     try {
//       const fileExtension = path.extname(originalName);
//       const fileName = `${uuidv4()}${fileExtension}`;
//       const key = `${folder}/${fileName}`;

//       console.log("Uploading to R2:", {
//         bucket: process.env.R2_BUCKET_NAME,
//         key: key,
//         endpoint: process.env.R2_ENDPOINT,
//       });

//       const command = new PutObjectCommand({
//         Bucket: process.env.R2_BUCKET_NAME,
//         Key: key,
//         Body: fileBuffer,
//         ContentType: this.getContentType(fileExtension),
//         // Add these for better compatibility
//         CacheControl: "public, max-age=31536000",
//       });

//       await r2Client.send(command);

//       // Construct the URL - use the public URL
//       const url = `${process.env.R2_PUBLIC_URL}/${key}`;
//       console.log("File uploaded successfully:", url);
//       return url;
//     } catch (error) {
//       console.error("Error uploading to R2:", error);
//       throw new Error("Failed to upload file to R2");
//     }
//   }

//   static async deleteFile(fileUrl) {
//     try {
//       // Extract key from URL
//       const urlParts = fileUrl.split("/");
//       const key = urlParts.slice(urlParts.indexOf("banners")).join("/");

//       const command = new DeleteObjectCommand({
//         Bucket: process.env.R2_BUCKET_NAME,
//         Key: key,
//       });

//       await r2Client.send(command);
//       console.log("File deleted successfully:", fileUrl);
//     } catch (error) {
//       console.error("Error deleting from R2:", error);
//       throw new Error("Failed to delete file from R2");
//     }
//   }

//   static getContentType(extension) {
//     const types = {
//       ".jpg": "image/jpeg",
//       ".jpeg": "image/jpeg",
//       ".png": "image/png",
//       ".gif": "image/gif",
//       ".webp": "image/webp",
//       ".svg": "image/svg+xml",
//     };
//     return types[extension.toLowerCase()] || "application/octet-stream";
//   }
// }

// module.exports = R2Service;





// services/R2Service.js   (unchanged existing code + new methods at the bottom)

const { PutObjectCommand, DeleteObjectCommand } = require("@aws-sdk/client-s3");
const r2Client = require("../Config/r2");
const { v4: uuidv4 } = require("uuid");
const path = require("path");

class R2Service {
  // ============================================================
  // ✅ EXISTING METHOD — DO NOT MODIFY (used in 100+ places)
  // ============================================================
  static async uploadFile(fileBuffer, originalName, folder = "banners") {
    try {
      const fileExtension = path.extname(originalName);
      const fileName = `${uuidv4()}${fileExtension}`;
      const key = `${folder}/${fileName}`;

      const command = new PutObjectCommand({
        Bucket: process.env.R2_BUCKET_NAME,
        Key: key,
        Body: fileBuffer,
        ContentType: this.getContentType(fileExtension),
        CacheControl: "public, max-age=31536000",
      });

      await r2Client.send(command);
      const url = `${process.env.R2_PUBLIC_URL}/${key}`;
      return url; // ⬅️ still a string — old callers happy
    } catch (error) {
      console.error("Error uploading to R2:", error);
      throw new Error("Failed to upload file to R2");
    }
  }

  // ============================================================
  // ✅ EXISTING METHOD — DO NOT MODIFY
  // ============================================================
  static async deleteFile(fileUrl) {
    try {
      const urlParts = fileUrl.split("/");
      const key = urlParts.slice(urlParts.indexOf("banners")).join("/");

      const command = new DeleteObjectCommand({
        Bucket: process.env.R2_BUCKET_NAME,
        Key: key,
      });

      await r2Client.send(command);
      console.log("File deleted successfully:", fileUrl);
    } catch (error) {
      console.error("Error deleting from R2:", error);
      throw new Error("Failed to delete file from R2");
    }
  }

  // ============================================================
  // ✅ EXISTING METHOD — extend map, never remove keys
  // ============================================================
  static getContentType(extension) {
    const types = {
      ".jpg": "image/jpeg",
      ".jpeg": "image/jpeg",
      ".png": "image/png",
      ".gif": "image/gif",
      ".webp": "image/webp",
      ".svg": "image/svg+xml",
      // 🆕 ADD-ONLY — safe, no existing callers affected
      ".pdf": "application/pdf",
      ".xlsx": "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
      ".xls": "application/vnd.ms-excel",
      ".csv": "text/csv",
      ".doc": "application/msword",
      ".docx": "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
      ".zip": "application/zip",
    };
    return types[extension.toLowerCase()] || "application/octet-stream";
  }

  // ============================================================
  // 🆕 NEW METHOD — returns { url, key }. Only used by lead flow.
  // ============================================================
  static async uploadFileWithKey(fileBuffer, originalName, folder = "leads") {
    const fileExtension = path.extname(originalName);
    const fileName = `${uuidv4()}${fileExtension}`;
    const key = `${folder}/${fileName}`;

    const command = new PutObjectCommand({
      Bucket: process.env.R2_BUCKET_NAME,
      Key: key,
      Body: fileBuffer,
      ContentType: this.getContentType(fileExtension),
      CacheControl: "public, max-age=31536000",
    });

    await r2Client.send(command);

    const url = `${process.env.R2_PUBLIC_URL}/${key}`;
    return { url, key };
  }

  // ============================================================
  // 🆕 NEW METHOD — delete when you already have the key
  // ============================================================
  static async deleteByKey(key) {
    const command = new DeleteObjectCommand({
      Bucket: process.env.R2_BUCKET_NAME,
      Key: key,
    });
    await r2Client.send(command);
    console.log("Deleted by key:", key);
    return true;
  }
}

module.exports = R2Service;