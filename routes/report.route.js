import { Router } from "express";
const router = Router();
import * as reportController from "../controllers/report.controller.js";
import authenticateUser from "../middlewares/authenticateUser.middleware.js";

router.post("", authenticateUser, reportController.createReport);
router.get("", authenticateUser, reportController.getUserReports);
router.get("/all", authenticateUser, reportController.getAllReports);
router.get("/stats", authenticateUser, reportController.getUserReportStats);
router.get("/filter", authenticateUser, reportController.filterUserReports);

router.get("/:id", authenticateUser, reportController.getReport);
router.put("/:id", authenticateUser, reportController.updateReport);
router.delete("/:id", authenticateUser, reportController.deleteReport);


export default router;