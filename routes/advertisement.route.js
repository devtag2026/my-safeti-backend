import { Router } from "express";
const router = Router();
import * as advertisementController from "../controllers/advertisement.controller.js";
import authenticateUser from "../middlewares/authenticateUser.middleware.js";

router.post("", authenticateUser, advertisementController.createAdvertisement);
router.get("", authenticateUser, advertisementController.getAdvertisements);
router.get("/:id", authenticateUser, advertisementController.getAdvertisement);
router.put("/:id", authenticateUser, advertisementController.updateAdvertisement);
router.delete("/:id", authenticateUser, advertisementController.deleteAdvertisement);

export default router;