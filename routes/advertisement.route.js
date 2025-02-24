import express from "express";
import * as adsController from "../controllers/advertisement.controller.js";
import handleUpload from "../middlewares/upload.middleware.js";
import authenticateUser from "../middlewares/authenticateUser.middleware.js";

const router = express.Router();

router.get("/", authenticateUser, adsController.fetchActiveAds);
router.post(
  "/",
  authenticateUser,
  handleUpload("ads", 1, 5),
  adsController.uploadAdvertisement
);

router.put("/:id", authenticateUser, adsController.modifyAdvertisement);
router.delete("/:id", authenticateUser, adsController.removeAdvertisement);

export default router;
