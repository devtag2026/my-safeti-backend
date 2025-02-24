import { Router } from "express";
import * as userController from "../controllers/user.controller.js";
import authenticateUser from "../middlewares/authenticateUser.middleware.js";

const router = Router();
router.get("/", authenticateUser, userController.getUser);
router.get("/all", authenticateUser, userController.getAllUsers);
router.patch("/", authenticateUser, userController.updateUser);
router.patch("/:id", authenticateUser, userController.updateUser);

export default router;
