import { Router } from "express";
const router = Router();
import * as advertisementController from "../controllers/advertisement.controller.js";
import fetchUser from "../middlewares/fetchUser.js";

router.post("", fetchUser, advertisementController.createAdvertisement);
router.get("", fetchUser, advertisementController.getAdvertisements);
router.get("/:id", fetchUser, advertisementController.getAdvertisement);
router.put("/:id", fetchUser, advertisementController.updateAdvertisement);
router.delete("/:id", fetchUser, advertisementController.deleteAdvertisement);

export default router;