import { Router } from "express";
import * as userController from "../controllers/user.controller.js";
import authenticateUser from "../middlewares/authenticateUser.middleware.js";

const router = Router();
router.get("/", authenticateUser, userController.getUser);
router.get(
  "/getClientsAndAdmins",
  authenticateUser,
  userController.getAllClientsAndAdmins
);
router.patch("/", authenticateUser, userController.updateUser);
router.patch("/:id", authenticateUser, userController.updateUser);
router.get("/new-signups", authenticateUser, userController.getNewSignups);
router.post(
  "/createUserByAdmin",
  authenticateUser,
  userController.createUserByAdmin
);
router.put(
  "/updateUserByAdmin/:id",
  authenticateUser,
  userController.updateUserByAdmin
);
router.delete(
  "/deleteUserByAdmin/:id",
  authenticateUser,
  userController.deleteUserByAdmin
);

export default router;
