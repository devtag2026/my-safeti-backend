import multer from "multer";
import { CloudinaryStorage } from "multer-storage-cloudinary";
import cloudinary from "./../config/cloudinary.config.js";

// Configure Cloudinary Storage for Multer
const storage = new CloudinaryStorage({
  cloudinary,
  params: {
    folder: "media_uploads",
    allowed_formats: ["jpg", "jpeg", "png", "gif", "mp4", "mov", "avi"],
  },
});

const upload = multer({ storage });

export default upload;
