import express from "express";
import { isAuthenticated } from "../middleware/auth";
import IssueModel from "../models/issue.model";
import { upload } from "../middleware/upload";
import {
  addReply,
  addComment,
  createIssue,
  deleteIssue,
  getIssueAuditLogs,
  toggleLike,
  editComment,
  deleteComment,
  editReply,
  deleteReply,
} from "../controllers/issue.controller";

const router = express.Router();

// ── STATIC ROUTES FIRST (before /:id) ──────────────────────────────────────

router.post("/", isAuthenticated, upload.array("images", 10), createIssue);

router.get("/public", async (req, res) => {
  const issues = await IssueModel.find()
    .populate("citizen", "fullName avatar role")
    .populate("comments.user", "fullName avatar userName role")
    .populate("comments.replies.user", "fullName avatar userName role")
    .sort({ createdAt: -1 });

  res.json({ success: true, issues });
});

router.get("/categories", (req, res) => {
  res.json({
    success: true,
    categories: ["road", "water", "electricity", "garbage"],
  });
});

router.get("/audit/:id", isAuthenticated, getIssueAuditLogs);

router.get("/", isAuthenticated, async (req: any, res) => {
  const page = parseInt(req.query.page as string) || 1;
  const limit = 10;
  const skip = (page - 1) * limit;

  const filter = req.user.role === "admin" ? {} : { citizen: req.user._id };

  const total = await IssueModel.countDocuments(filter);

  const issues = await IssueModel.find(filter)
    .populate("citizen", "fullName userName email avatar")
    .sort({ createdAt: -1 })
    .skip(skip)
    .limit(limit);

  res.json({
    success: true,
    issues,
    totalPages: Math.ceil(total / limit),
    currentPage: page,
  });
});

// ── DYNAMIC ROUTES AFTER (/:id catches everything) ─────────────────────────

router.put("/:id/like", isAuthenticated, toggleLike);

router.post("/:id/comment", isAuthenticated, addComment);
router.put("/:id/comment/:commentId", isAuthenticated, editComment);
router.delete("/:id/comment/:commentId", isAuthenticated, deleteComment);

router.post("/:id/comment/:commentId/reply", isAuthenticated, addReply);
router.put(
  "/:id/comment/:commentId/reply/:replyId",
  isAuthenticated,
  editReply,
);
router.delete(
  "/:id/comment/:commentId/reply/:replyId",
  isAuthenticated,
  deleteReply,
);

router.delete("/:id", isAuthenticated, deleteIssue);

router.get("/:id", isAuthenticated, async (req, res) => {
  const issue = await IssueModel.findById(req.params.id).populate(
    "citizen",
    "fullName userName email avatar role",
  );

  if (!issue) return res.status(404).json({ success: false });

  res.json({ success: true, issue });
});

export default router;
