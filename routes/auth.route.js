import { Router } from "express";
const router = Router();
import * as authController from "../controllers/auth.controller.js";

router.post("/register", authController.registerUser);
router.post("/login", authController.loginUser);
router.post("/emailSender", authController.sendEmail);

export default router;