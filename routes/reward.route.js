import { Router} from "express";
const router = Router();
import * as rewardController from "../controllers/reward.controller.js";
import fetchUser from "../middlewares/fetchUser.js";

router.get("", fetchUser, rewardController.getRewards);
router.post("/:reportId", fetchUser, rewardController.createReward);
router.get("/:id", fetchUser, rewardController.getReward);
router.put("/:id", rewardController.updateReward);

export default router;