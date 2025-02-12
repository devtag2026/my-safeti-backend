import { Router } from "express";
const router = Router();
import * as transactionController from "../controllers/transaction.controller.js";
import fetchUser from "../middlewares/fetchUser.js";

router.post(
  "/media-access",
  fetchUser,
  transactionController.createTransaction
);
router.get("", fetchUser, transactionController.getTransactions);
router.get("/:id", transactionController.getTransaction);

export default router;
