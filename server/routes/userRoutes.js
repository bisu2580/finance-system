import express from "express";
import {
  getAllUsers,
  getUserById,
  updateUser,
  deleteUser,
  toggleUserStates,
} from "../controllers/userController.js";
import verifyIdToken from "../middleware/verifyToken.js";
import { authorizeRoles } from "../middleware/roleMiddleware.js";

const router = express.Router();

// All user routes require authentication and admin role
router.use(verifyIdToken, authorizeRoles("admin"));
router.get("/", getAllUsers);
router.get("/:id", getUserById);
router.patch("/:id", updateUser); // update role
router.patch("/:id/toggle-status", toggleUserStates); // toggle active/inactive
router.delete("/:id", deleteUser);

export default router;
