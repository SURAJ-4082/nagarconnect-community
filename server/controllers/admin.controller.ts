import "dotenv/config";
import { Request, Response, NextFunction } from "express";
import userModel from "../models/user.model";
import ErrorHandler from "../utils/ErrorHandler";
import { CatchAsyncError } from "../middleware/catchAsyncErrors";
import IssueModel from "../models/issue.model";
import NotificationModel from "../models/notification.model";
import AuditModel from "../models/audit.model";
import sendMail from "../utils/sendMail";
import { sendNotification } from "../utils/notificationSender";

// 1. Get All Users
export const getAllUsers = CatchAsyncError(
  async (req: Request, res: Response) => {
    const { search } = req.query;
    const page = parseInt(req.query.page as string) || 1;
    const limit = 10;
    const skip = (page - 1) * limit;

    let filter: any = {};
    if (search) {
      filter = {
        $or: [
          { fullName: { $regex: search, $options: "i" } },
          { email: { $regex: search, $options: "i" } },
          { userName: { $regex: search, $options: "i" } },
        ],
      };
    }

    const total = await userModel.countDocuments(filter);
    const users = await userModel
      .find(filter)
      .select("-password")
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit);

    res.status(200).json({
      success: true,
      users,
      totalPages: Math.ceil(total / limit),
      currentPage: page,
    });
  },
);

// 2. Get Single User
export const getSingleUser = CatchAsyncError(
  async (req: Request, res: Response, next: NextFunction) => {
    const user = await userModel.findById(req.params.id).select("-password");
    if (!user) return next(new ErrorHandler("User not found", 404));
    res.status(200).json({ success: true, user });
  },
);

// 3. Update User Role
export const updateUserRole = CatchAsyncError(
  async (req: Request, res: Response, next: NextFunction) => {
    const { role } = req.body;
    const user = await userModel.findById(req.params.id);
    if (!user) return next(new ErrorHandler("User not found", 404));
    user.role = role;
    await user.save();
    res.status(200).json({ success: true, message: "Role updated", user });
  },
);

// 4. Delete User
export const deleteUserByAdmin = CatchAsyncError(
  async (req: Request, res: Response, next: NextFunction) => {
    const user = await userModel.findById(req.params.id);
    if (!user) return next(new ErrorHandler("User not found", 404));
    await user.deleteOne();
    res.status(200).json({ success: true, message: "User deleted" });
  },
);

// 5. Get Admin Stats
export const getAdminStats = CatchAsyncError(
  async (req: Request, res: Response) => {
    const totalUsers = await userModel.countDocuments();

    const totalIssues = await IssueModel.countDocuments();

    /* STATUS */
    const statusCounts = await IssueModel.aggregate([
      {
        $group: {
          _id: "$status",
          count: { $sum: 1 },
        },
      },
    ]);

    const formattedStatus: Record<string, number> = {
      Submitted: 0,
      Assigned: 0,
      "In Progress": 0,
      Resolved: 0,
      Closed: 0,
    };

    statusCounts.forEach((item) => {
      formattedStatus[item._id] = item.count;
    });

    /* PRIORITY */
    const priorityCounts = await IssueModel.aggregate([
      {
        $group: {
          _id: "$priorityLevel",
          count: { $sum: 1 },
        },
      },
    ]);

    const formattedPriority: Record<string, number> = {
      Low: 0,
      Medium: 0,
      High: 0,
    };

    priorityCounts.forEach((item) => {
      if (item._id) {
        formattedPriority[item._id] = item.count;
      }
    });

    /* CATEGORY */
    const categoryCounts = await IssueModel.aggregate([
      {
        $group: {
          _id: "$category",
          count: { $sum: 1 },
        },
      },
    ]);

    const formattedCategory: Record<string, number> = {};

    categoryCounts.forEach((item) => {
      formattedCategory[item._id] = item.count;
    });

    /* TODAY */
    const today = new Date();

    today.setHours(0, 0, 0, 0);

    const todayUsers = await userModel.countDocuments({
      createdAt: { $gte: today },
    });

    const todayIssues = await IssueModel.countDocuments({
      createdAt: { $gte: today },
    });

    const overdueIssues = await IssueModel.countDocuments({
      isOverdue: true,
    });

    /* YEARLY */
    const oneYearAgo = new Date();

    oneYearAgo.setFullYear(oneYearAgo.getFullYear() - 1);

    const monthlyUsers = await userModel.aggregate([
      {
        $match: {
          createdAt: { $gte: oneYearAgo },
        },
      },
      {
        $group: {
          _id: { $month: "$createdAt" },
          count: { $sum: 1 },
        },
      },
      {
        $sort: { _id: 1 },
      },
    ]);

    const monthlyIssues = await IssueModel.aggregate([
      {
        $match: {
          createdAt: { $gte: oneYearAgo },
        },
      },
      {
        $group: {
          _id: { $month: "$createdAt" },
          count: { $sum: 1 },
        },
      },
      {
        $sort: { _id: 1 },
      },
    ]);

    /* NOTIFICATIONS */
    const recentNotifications = await NotificationModel.find()
      .sort({ createdAt: -1 })
      .limit(5);

    res.status(200).json({
      success: true,

      totalUsers,
      totalIssues,

      issueStatus: formattedStatus,

      priorityStats: formattedPriority,

      categoryStats: formattedCategory,

      todayUsers,
      todayIssues,
      overdueIssues,

      recentNotifications,

      monthlyUsers,
      monthlyIssues,
    });
  },
);

// 6. Get All Issues — admin only, full populate
export const getAllIssuesAdmin = CatchAsyncError(
  async (req: Request, res: Response) => {
    const page = parseInt(req.query.page as string) || 1;
    const limit = 10;
    const skip = (page - 1) * limit;

    const { search, status, category } = req.query;

    let filter: any = {};
    if (status) filter.status = status;
    if (category) filter.category = category;
    if (search) {
      filter.title = { $regex: search, $options: "i" };
    }

    const total = await IssueModel.countDocuments(filter);

    const issues = await IssueModel.find(filter)
      .populate("citizen", "fullName email avatar userName role")
      .populate("assignedTo", "fullName email avatar")
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit);

    res.status(200).json({
      success: true,
      issues,
      totalPages: Math.ceil(total / limit),
      currentPage: page,
      total,
    });
  },
);

// 7. Update Issue — status, department, assignedTo + audit + email
export const updateIssue = CatchAsyncError(
  async (req: any, res: Response, next: NextFunction) => {
    const { status, department, assignedTo, remark, assignedLocation } =
      req.body;

    const issue = await IssueModel.findById(req.params.id)
      .populate("citizen", "fullName email")
      .populate("assignedTo", "fullName");

    if (!issue) return next(new ErrorHandler("Issue not found", 404));

    const previousStatus = issue.status;
    const previousDepartment = issue.department;
    const previousAssignedTo = issue.assignedTo;
    const previousAssignedLocation = issue.assignedLocation;

    const changes: Record<string, { from: any; to: any }> = {};

    if (status && status !== issue.status) {
      changes.status = { from: issue.status, to: status };
      issue.status = status;
    }
    if (department && department !== issue.department) {
      changes.department = { from: issue.department, to: department };
      issue.department = department;
    }
    if (assignedTo !== undefined) {
      changes.assignedTo = { from: previousAssignedTo, to: assignedTo };
      issue.assignedTo = assignedTo || null;
    }
    if (
      assignedLocation !== undefined &&
      assignedLocation !== issue.assignedLocation
    ) {
      changes.assignedLocation = {
        from: issue.assignedLocation,
        to: assignedLocation,
      };
      issue.assignedLocation = assignedLocation;
    }

    await issue.save();

    // No changes — return early
    if (Object.keys(changes).length === 0) {
      return res.json({ success: true, issue });
    }

    // ── Audit log ──
    await AuditModel.create({
      issue: issue._id,
      action: "ISSUE_UPDATED",
      previousValue: {
        status: previousStatus,
        department: previousDepartment,
        assignedTo: previousAssignedTo,
        assignedLocation: previousAssignedLocation,
      },
      newValue: { status, department, assignedTo, assignedLocation },
      performedBy: req.user._id,
    });

    // ── Resolve assigned admin name ──
    let assignedAdminName: string | null = null;
    if (assignedTo) {
      const assignedAdmin = await userModel
        .findById(assignedTo)
        .select("fullName");
      assignedAdminName = assignedAdmin?.fullName || null;
    }

    const citizen = issue.citizen as any;
    const notificationTitle = `Your issue "${issue.title}" has been updated`;
    const notificationMessage = `Status changed from ${previousStatus} to ${issue.status}.`;

    // ── Notify CITIZEN (mail + system notification) ──
    if (citizen?._id) {
      await sendNotification({
        recipientId: citizen._id.toString(),
        recipientEmail: citizen.email,
        recipientName: citizen.fullName,

        title: notificationTitle,
        message: notificationMessage,

        issueId: issue._id.toString(),
        issueTitle: issue.title,

        category: issue.category,
        status: issue.status,
        priority: issue.priorityLevel,

        type: issue.status === "Resolved" ? "issueResolved" : "issueUpdates",

        previousStatus,
        newStatus: issue.status,

        department: issue.department,

        assignedToName: assignedAdminName || undefined,

        remark,

        template: "status-update-mail",
      });
    }

    // ── Notify ALL ADMINS (system notification + mail) ──
    const admins = await userModel.find({ role: "admin" });

    for (const admin of admins) {
      // Skip the admin who made the change
      if (admin._id.toString() === req.user._id.toString()) continue;

      await sendNotification({
        recipientId: admin._id.toString(),
        recipientEmail: admin.email,
        recipientName: admin.fullName,

        title: `Issue "${issue.title}" updated`,

        message: `${req.user.fullName || "Admin"} changed status to ${issue.status}.`,

        issueId: issue._id.toString(),
        issueTitle: issue.title,

        category: issue.category,
        status: issue.status,
        priority: issue.priorityLevel,

        type: issue.status === "Resolved" ? "issueResolved" : "issueUpdates",

        previousStatus,
        newStatus: issue.status,

        department: issue.department,

        assignedToName: assignedAdminName || undefined,

        remark,

        template: "status-update-mail",
      });
    }

    // ── Re-fetch with population ──
    const updated = await IssueModel.findById(issue._id)
      .populate("citizen", "fullName email avatar userName role")
      .populate("assignedTo", "fullName email avatar");

    res.json({ success: true, issue: updated });
  },
);

// 8. Get Audit Logs for an issue
export const getAuditLogs = CatchAsyncError(
  async (req: Request, res: Response) => {
    const logs = await AuditModel.find({ issue: req.params.id })
      .populate("performedBy", "fullName email avatar")
      .sort({ createdAt: -1 });

    res.status(200).json({ success: true, logs });
  },
);

// 9. Get all admins — for assignee dropdown
export const getAllAdmins = CatchAsyncError(
  async (req: Request, res: Response) => {
    const admins = await userModel
      .find({ role: "admin" })
      .select("fullName email avatar");
    res.status(200).json({ success: true, admins });
  },
);

// 10. Export Users (without sensitive info)
export const exportUsers = CatchAsyncError(
  async (req: Request, res: Response) => {
    const users = await userModel
      .find()
      .select("-password")
      .sort({ createdAt: -1 });
    res.status(200).json({ success: true, users });
  },
);

// 11. Export Issues (full populate, for admin use)
export const exportIssues = CatchAsyncError(
  async (req: Request, res: Response) => {
    const issues = await IssueModel.find()
      .populate("citizen", "fullName email")
      .sort({ createdAt: -1 });
    res.status(200).json({ success: true, issues });
  },
);

// Create Issue by Admin (on behalf of citizens without tech access)
export const createIssueByAdmin = CatchAsyncError(
  async (req: any, res: Response, next: NextFunction) => {
    const {
      title,
      description,
      category,
      priority,
      location,
      assignedLocation,
      department,
    } = req.body;

    if (!title || !description || !category) {
      return next(
        new ErrorHandler("Title, description and category are required", 400),
      );
    }

    let imageUrl = "";
    if (req.file) {
      imageUrl = `http://localhost:8000/uploads/${req.file.filename}`;
    }

    const finalPriority: "Low" | "Medium" | "High" =
      priority === "Low" || priority === "High" ? priority : "Medium";

    const issue = new IssueModel({
      title,
      description,
      category,
      location: location || "",
      assignedLocation: assignedLocation || "",
      department: department || "General",
      image: imageUrl,
      citizen: req.user._id,
      createdBy: req.user._id,
      urgency: 3,
      severity: 3,
      publicImpact: 3,
      priorityScore: 3,
      priorityLevel: finalPriority, // ← correct field name
      slaDeadline: new Date(Date.now() + 48 * 60 * 60 * 1000),
      status: "Assigned" as const,
    });

    await issue.save(); // ← use save() instead of create() to avoid type issues

    await AuditModel.create({
      issue: issue._id,
      action: "ISSUE_CREATED",
      newValue: issue.toObject(),
      performedBy: req.user._id,
    });

    res.status(201).json({ success: true, issue });
  },
);

export const sendSystemAnnouncement = CatchAsyncError(
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { title, message } = req.body;

      if (!title || !message) {
        return next(new ErrorHandler("Title and message required", 400));
      }

      const users = await userModel.find();

      for (const user of users) {
        await sendNotification({
          recipientId: user._id.toString(),

          recipientEmail: user.email,

          recipientName: user.fullName,

          title,
          message,

          issueId: "",

          issueTitle: "",

          category: "",

          status: "",

          priority: "",

          type: "announcements",

          notificationType: "announcement",
        });
      }

      res.status(200).json({
        success: true,
        message: "Announcement sent successfully",
      });
    } catch (error: any) {
      return next(new ErrorHandler(error.message, 400));
    }
  },
);
