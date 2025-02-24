import express from "express";
import * as adsController from "../controllers/advertisement.controller.js";
import handleUpload from "../middlewares/upload.middleware.js";

const router = express.Router();

router.get("/", adsController.fetchActiveAds);
router.post("/", handleUpload("ads", 1, 5), adsController.uploadAdvertisement);

router.put("/:id", adsController.modifyAdvertisement);
router.delete("/:id", adsController.removeAdvertisement);

export default router;
