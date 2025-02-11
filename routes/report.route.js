import { Router } from "express";
const router = Router();
import * as reportController from "../controllers/report.controller";
import fetchUser from "../middlewares/fetchUser";

router.post("", fetchUser, reportController.createReport);
router.get("", fetchUser, reportController.getAllReports);
router.get("/:id", fetchUser, reportController.getReport);
router.put("/:id", fetchUser, reportController.updateReport);
router.delete("/:id", fetchUser, reportController.deleteReport);

export default router;