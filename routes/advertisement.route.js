import { Router } from "express";
const router = Router();
import * as advertisementController from "../controllers/advertisement.controller.js";

router.post("", advertisementController.createAdvertisement);
router.get("", advertisementController.getAdvertisements);
router.get("/:id", advertisementController.getAdvertisement);
router.put("/:id", advertisementController.updateAdvertisement);
router.delete("/:id", advertisementController.deleteAdvertisement);

export default router;