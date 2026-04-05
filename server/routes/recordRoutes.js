import express from "express";
import {
  createRecord,
  getAllRecords,
  getRecordById,
  updateRecord,
  deleteRecord,
} from "../controllers/recordController.js";
import verifyIdToken from "../middleware/verifyToken.js";
import { authorizeRoles } from "../middleware/roleMiddleware.js";

const router = express.Router();

router.use(verifyIdToken);

router.post("/create-record", authorizeRoles("admin"), createRecord);
router.get(
  "/get-all-records",
  authorizeRoles("admin", "analyst", "viewer"),
  getAllRecords,
);
router.get(
  "/get-records/:id",
  authorizeRoles("admin", "analyst", "viewer"),
  getRecordById,
);
router.patch("/update-record/:id", authorizeRoles("admin"), updateRecord);
router.delete("/delete-record/:id", authorizeRoles("admin"), deleteRecord);

export default router;
