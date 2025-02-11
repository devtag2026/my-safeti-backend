import { Router} from "express";
const router = Router();
import * as userController from "../controllers/user.controller";

router.post("/api/auth/register", userController.registerUser);

router.post("/api/auth/login", userController.loginUser);

router.get("/api/users", userController.getAllUsers);

router.put('/api/users/update', userController.updateUser);