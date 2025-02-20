import multer from "multer";
import { CloudinaryStorage } from "multer-storage-cloudinary";
import cloudinary from "./../config/cloudinary.config.js";

// Configure Cloudinary Storage for Multer
const storage = new CloudinaryStorage({
  cloudinary,
  params: {
    folder: "media_uploads",
    allowed_formats: ["jpg", "jpeg", "png", "gif", "mp4", "mov", "avi"],
    resource_type: "auto", // Supports both images and videos
  },
});

// Multer setup for multiple files (up to 10 files)
const upload = multer({
  storage,
  limits: { fileSize: 10 * 1024 * 1024 }, // Max file size 10MB
}).array("files", 10); // "files" is the field name, and 10 is the max number of files allowed

const handleUpload = (req, res, next) => {
  upload(req, res, (error) => {
    if (error) {
      return res.status(400).json({
        message: `Error uploading files: ${error.message}`,
        error: error,
      });
    }

    if (!req.files || req.files.length === 0) {
      return res.status(400).json({
        message: "No files uploaded",
      });
    }
    next();
  });
};

export default handleUpload;
