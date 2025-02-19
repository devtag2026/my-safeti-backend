import { Router } from "express";
import * as mediaRequestController from "../controllers/mediaRequest.controller.js";
import authenticateUser from "../middlewares/authenticateUser.middleware.js";
import upload from "../middlewares/upload.middleware.js";

const router = Router();

router.post("/request", authenticateUser, mediaRequestController.requestMedia);
router.get("/", authenticateUser, mediaRequestController.getUserMediaRequests);
router.get(
  "/client",
  authenticateUser,
  mediaRequestController.getClientMediaRequests
);
router.get(
  "/pending",
  authenticateUser,
  mediaRequestController.getPendingUploads
);
router.post(
  "/upload/:id",
  authenticateUser,
  upload.single("file"),
  mediaRequestController.uploadMedia
);
router.patch(
  "/:id/status",
  authenticateUser,
  mediaRequestController.changeMediaStatus
);

export default router;
