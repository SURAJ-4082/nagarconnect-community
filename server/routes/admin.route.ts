import express from "express";
import { isAuthenticated, authorizeRoles } from "../middleware/auth";
import {
  getAllUsers,
  getSingleUser,
  updateUserRole,
  deleteUserByAdmin,
  getAdminStats,
  getAllIssuesAdmin,
  updateIssue,
  getAuditLogs,
  getAllAdmins,
  exportUsers,
  exportIssues,
  createIssueByAdmin,
} from "../controllers/admin.controller";
import { upload } from "../middleware/upload";
import { sendSystemAnnouncement } from "../controllers/admin.controller";

const adminRouter = express.Router();

const isAdmin = [isAuthenticated, authorizeRoles("admin")];

// Stats
adminRouter.get("/stats", ...isAdmin, getAdminStats);

// Users
adminRouter.get("/users", ...isAdmin, getAllUsers);
adminRouter.get("/users/admins", ...isAdmin, getAllAdmins);
adminRouter.get("/users/:id", ...isAdmin, getSingleUser);
adminRouter.put("/users/:id/role", ...isAdmin, updateUserRole);
adminRouter.delete("/users/:id", ...isAdmin, deleteUserByAdmin);

// Issues
adminRouter.get("/issues", ...isAdmin, getAllIssuesAdmin);
adminRouter.put("/issues/:id", ...isAdmin, updateIssue);
adminRouter.get("/issues/:id/audit", ...isAdmin, getAuditLogs);

// Export
adminRouter.get("/export/users", ...isAdmin, exportUsers);
adminRouter.get("/export/issues", ...isAdmin, exportIssues);

adminRouter.post(
  "/issues",
  ...isAdmin,
  upload.single("image"),
  createIssueByAdmin,
);

adminRouter.post("/announcement", ...isAdmin, sendSystemAnnouncement);

export default adminRouter;
