import { Router } from "express";
const router = Router();
import * as authController from "../controllers/auth.controller";

router.post("/register", authController.registerUser);
router.post("/login", authController.loginUser);