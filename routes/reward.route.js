import { Router} from "express";
const router = Router();
import * as rewardController from "../controllers/reward.controller.js";
import fetchUser from "../middlewares/fetchUser.js";

router.post("", fetchUser, rewardController.createReward);
router.get("", fetchUser, rewardController.getRewards);
router.get("/:id", fetchUser, rewardController.getReward);
router.put("/:id", rewardController.updateReward);

export default router;