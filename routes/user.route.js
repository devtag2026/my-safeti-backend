import { Router } from "express";
import * as userController from "../controllers/user.controller.js";
import authenticateUser from "../middlewares/authenticateUser.middleware.js";

const router = Router();
router.get("/", authenticateUser, userController.getUser);
router.get("/all", authenticateUser, userController.getAllUsers);
router.patch("/", authenticateUser, userController.updateUser); //if user wants to updtae his own profile
router.patch("/:id", authenticateUser, userController.updateUser); //if admin want to update user profile

export default router;
