import { Router } from "express";
const router = Router();
import * as reportController from "../controllers/report.controller.js";
import fetchUser from "../middlewares/fetchUser.js";

router.post("", fetchUser, reportController.createReport);
router.get("", fetchUser, reportController.getUserReports);
router.get("/all", fetchUser, reportController.getAllReports);
router.get("/:id", fetchUser, reportController.getReport);
router.put("/:id", fetchUser, reportController.updateReport);
router.delete("/:id", fetchUser, reportController.deleteReport);

export default router;