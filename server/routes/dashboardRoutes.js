import express from "express";
import {
  getSummary,
  getTrends,
  getCategoryBreakdown,
  getRecentActivity,
} from "../controllers/dashboardController.js";
import verifyIdToken from "../middleware/verifyToken.js";
import { authorizeRoles } from "../middleware/roleMiddleware.js";

const router = express.Router();

router.use(verifyIdToken, authorizeRoles("admin", "analyst"));

router.get("/summary", getSummary);
router.get("/trends", getTrends);
router.get("/category-breakdown", getCategoryBreakdown);
router.get("/recent", getRecentActivity);

export default router;
