import { Router } from "express";
const router = Router();
import * as transactionController from "../controllers/transaction.controller.js";

router.post(
  "/api/transactions/media-access",
  transactionController.createTransaction
);
router.get("", transactionController.getTransactions);
router.get("/:id", transactionController.getTransaction);
router.put("/:id", transactionController.updateTransaction);
router.delete("/:id", transactionController.deleteTransaction);

export default router;
