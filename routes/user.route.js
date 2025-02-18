import { Router } from "express";
const router = Router();
import * as userController from "../controllers/user.controller.js";
import fetchUser from "../middlewares/fetchUser.js";

router.get("/me", fetchUser, userController.getUser);
router.get("/all", fetchUser, userController.getAllUsers);
router.put("/me", fetchUser, userController.updateUser);
router.put("/client-status/:id", userController.changeClientStatus);

export default router;
