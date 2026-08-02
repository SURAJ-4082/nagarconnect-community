import { Request, Response, NextFunction } from "express";
import IssueModel from "../models/issue.model";
import ErrorHandler from "../utils/ErrorHandler";
import { CatchAsyncError } from "../middleware/catchAsyncErrors";
import { calculatePriority } from "../utils/priorityEngine";
import { assignDepartment } from "../utils/departmentRouter";
import AuditModel from "../models/audit.model";
import userModel from "../models/user.model";
import { sendNotification } from "../utils/notificationSender";
import sendMail from "../utils/sendMail";
import { getIO } from "../socketServer";
import { analyzeIssue } from "../utils/nlpService";

// SLA Calculation
const calculateSLA = (priority: string) => {
  const now = new Date();

  if (priority === "High") now.setHours(now.getHours() + 24);
  else if (priority === "Medium") now.setHours(now.getHours() + 48);
  else now.setHours(now.getHours() + 72);

  return now;
};

// CREATE ISSUE
export const createIssue = CatchAsyncError(
async (req: Request, res: Response, next: NextFunction) => {

    console.log("===== createIssue API called =====");

    let {
      title,
      description,
      category,
      priority,
      urgency,
      severity,
      publicImpact,
      location,
      locationCoords,
      customCategory,
    } = req.body;

    console.log("Backend req.body:", req.body);
    console.log ("Backend priority:", priority);

    //Store what the user selected
    const userSelectedPriority = priority || null;

    if (!req.user?._id) {
      return next(new ErrorHandler("Unauthorized", 401));
    }

    // NLP ANALYSIS
    console.log("Sending complaint to NLP...");

    const complaintText = `${title} ${description}`;
    const nlpResult = await analyzeIssue(complaintText);

    console.log("NLP Result:", nlpResult);

    const aiCategory = nlpResult.category ?? null;
    const aiCategoryConfidence =
      typeof nlpResult.category_confidence === "number"
        ? nlpResult.category_confidence
        : null;

    const aiPriorityLevel = nlpResult.priority ?? null;
    const aiPriorityScore =
      typeof nlpResult.priority_score === "number"
        ? nlpResult.priority_score
        : null;

    if (nlpResult.priority === "High") {
      urgency = 5;
    } else if (nlpResult.priority === "Medium") {
      urgency = 3;
    } else {
      urgency = 1;
    }

    // CATEGORY MAPPING 
    const categoryMap: any = {
      road: "Public Works",
      road_maintenance: "Public Works",
      road_damage: "Public Works",
      drainage: "Public Works",

      water_leak: "Water Department",
      water_supply: "Water Department",
      water: "Water Department",


      garbage: "Sanitation",
      garbage_collection: "Sanitation",
      waste: "Sanitation",

      fire: "Fire Department",

      health: "Health Department",
      medical: "Health Department",
      hospital: "Health Department",

      electricity: "Electricity Department",
      power: "Electricity Department",


    };

    if (category === "other" && customCategory) {
      category = customCategory;
    }

    const mappedCategory = categoryMap[category] || "Others";

    // HANDLE IMAGE (MULTER)
    let imageUrls: string[] = [];

    if (req.files && Array.isArray(req.files)) {
      imageUrls = req.files.map((file: any) => file.path);
    }

    // PRIORITY FIX

    let finalPriority = priority;

    if (!priority) {
      // Auto Detect Selected
      if (aiPriorityLevel) {
        finalPriority = aiPriorityLevel;
      } else {
        if (!urgency || !severity || !publicImpact) {
          urgency = 3;
          severity = 3;
          publicImpact = 3;
        }
      
      const { level } = calculatePriority(
        Number(urgency),
        Number(severity),
        Number(publicImpact),
        new Date(),
      );

      finalPriority = level;
    }
  }

  // Calculate priority score and SLA deadline
  const { score } = calculatePriority(
    Number(urgency || 3),
    Number(severity || 3),
    Number(publicImpact || 3),
    new Date(),
  );

  const slaDeadline = calculateSLA(finalPriority);

  // Use AI category if available, otherwise use the user's selected category
  const department = assignDepartment(
    (aiCategory?.trim() || mappedCategory).trim()
  );

    console.log("================================");
    console.log("User Category :", category);
    console.log("AI Category   :", aiCategory);
    console.log("Department    :", department);
    console.log("AI Priority   :", aiPriorityLevel);
    console.log("================================");

    // CREATE ISSUE 

    const issue = new IssueModel({
      title,
      description,
      category,

      urgency: Number(urgency || 3),
      severity: Number(severity || 3),
      publicImpact: Number(publicImpact || 3),

      priorityLevel: finalPriority,

      // Use AI score if available otherwise use calculated score
      priorityScore: aiPriorityScore ?? score,

      // Store what the user selected origonally
      userSelectedPriority,

      // AI prediction*
      aiPriorityLevel,
      aiPriorityScore,

      aiCategory,
      aiCategoryConfidence,

      slaDeadline,
      department,

      location,

      locationCoords: locationCoords
        ? typeof locationCoords === "string"
          ? JSON.parse(locationCoords)
          : locationCoords
        : null,

      images: imageUrls,

      createdBy: req.user._id,
      citizen: req.user._id,
    });

    await issue.save();

    await userModel.findByIdAndUpdate(req.user._id, {
      $push: { issue: issue._id },
    });

    // NOTIFICATIONS

    const admins = await userModel.find({ role: "admin" });

    for (const admin of admins) {
      await sendNotification({
        recipientId: admin._id.toString(),
        recipientEmail: admin.email,
        recipientName: admin.fullName,
        title: "New Issue Created",
        message: `New issue "${issue.title}" submitted.`,
        issueId: issue._id.toString(),
        issueTitle: issue.title,
        category: issue.category,
        status: issue.status,
        priority: issue.priorityLevel,
        description: issue.description,
        location: issue.location,
        images: issue.images,
        type: "issueUpdates",
      });
    }

    // AUDIT LOGGING

    await AuditModel.create({
      issue: issue._id,
      action: "ISSUE_CREATED",
      newValue: issue.toObject(),
      performedBy: req.user._id,
    });

    res.status(201).json({
      success: true,
      issue,
    });
  },
);

/* DELETE ISSUE                 */
export const deleteIssue = CatchAsyncError(
  async (req: Request, res: Response, next: NextFunction) => {
    const issue = await IssueModel.findById(req.params.id);

    if (!issue) {
      return next(new ErrorHandler("Issue not found", 404));
    }

    // optional: only owner can delete
    if (issue.citizen.toString() !== req.user?._id.toString()) {
      return next(new ErrorHandler("Not authorized", 403));
    }

    await issue.deleteOne();

    res.status(200).json({
      success: true,
      message: "Issue deleted",
    });
  },
);

/* GET AUDIT LOGS               */
export const getIssueAuditLogs = CatchAsyncError(
  async (req: Request, res: Response) => {
    const logs = await AuditModel.find({ issue: req.params.id })
      .populate("performedBy", "fullName userName email")
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      logs,
    });
  },
);

// Toggle Like
export const toggleLike = async (req: any, res: any) => {
  const issue = await IssueModel.findById(req.params.id);

  if (!issue) {
    return res.status(404).json({ success: false, message: "Issue not found" });
  }

  const userId = req.user._id;

  const alreadyLiked = issue.likes.some(
    (id: any) => id.toString() === userId.toString(),
  );

  if (alreadyLiked) {
    issue.likes = issue.likes.filter(
      (id: any) => id.toString() !== userId.toString(),
    );
  } else {
    issue.likes.push(userId);
  }

  await issue.save();

  res.json({ success: true, likes: issue.likes.length });
};

// Add Comment
export const addComment = async (req: any, res: any) => {
  const { text } = req.body;

  const issue = await IssueModel.findById(req.params.id);

  if (!issue) {
    return res.status(404).json({ success: false });
  }

  issue.comments.push({
    user: req.user._id,
    text,
    replies: [],
    createdAt: new Date(),
  });

  await issue.save();

  res.json({ success: true });
};

// Add Reply
export const addReply = async (req: any, res: any) => {
  const { text } = req.body;
  const { commentId } = req.params;

  const issue = await IssueModel.findById(req.params.id);

  if (!issue) {
    return res.status(404).json({ success: false });
  }

  const comment = issue.comments.find(
    (c: any) => c._id.toString() === commentId,
  );

  if (!comment) {
    return res
      .status(404)
      .json({ success: false, message: "Comment not found" });
  }

  comment.replies.push({
    user: req.user._id,
    text,
    createdAt: new Date(),
  });

  await issue.save();

  res.json({ success: true });
};

// Edit Comment
export const editComment = CatchAsyncError(
  async (req: any, res: any, next: any) => {
    const { text } = req.body;
    const { id, commentId } = req.params;

    const issue = await IssueModel.findById(id);
    if (!issue) return next(new ErrorHandler("Issue not found", 404));

    const comment = issue.comments.find(
      (c: any) => c._id.toString() === commentId,
    );
    if (!comment) return next(new ErrorHandler("Comment not found", 404));

    if (comment.user.toString() !== req.user._id.toString())
      return next(new ErrorHandler("Not authorized", 403));

    comment.text = text;
    await issue.save();

    res.json({ success: true });
  },
);

// Delete Comment
export const deleteComment = CatchAsyncError(
  async (req: any, res: any, next: any) => {
    const { id, commentId } = req.params;

    const issue = await IssueModel.findById(id);
    if (!issue) return next(new ErrorHandler("Issue not found", 404));

    const comment = issue.comments.find(
      (c: any) => c._id.toString() === commentId,
    );
    if (!comment) return next(new ErrorHandler("Comment not found", 404));

    if (comment.user.toString() !== req.user._id.toString())
      return next(new ErrorHandler("Not authorized", 403));

    issue.comments = issue.comments.filter(
      (c: any) => c._id.toString() !== commentId,
    );
    await issue.save();

    res.json({ success: true });
  },
);

// Edit Reply
export const editReply = CatchAsyncError(
  async (req: any, res: any, next: any) => {
    const { text } = req.body;
    const { id, commentId, replyId } = req.params;

    const issue = await IssueModel.findById(id);
    if (!issue) return next(new ErrorHandler("Issue not found", 404));

    const comment = issue.comments.find(
      (c: any) => c._id.toString() === commentId,
    );
    if (!comment) return next(new ErrorHandler("Comment not found", 404));

    const reply = comment.replies.find(
      (r: any) => r._id.toString() === replyId,
    );
    if (!reply) return next(new ErrorHandler("Reply not found", 404));

    if (reply.user.toString() !== req.user._id.toString())
      return next(new ErrorHandler("Not authorized", 403));

    reply.text = text;
    await issue.save();

    res.json({ success: true });
  },
);

// Delete Reply
export const deleteReply = CatchAsyncError(
  async (req: any, res: any, next: any) => {
    const { id, commentId, replyId } = req.params;

    const issue = await IssueModel.findById(id);
    if (!issue) return next(new ErrorHandler("Issue not found", 404));

    const comment = issue.comments.find(
      (c: any) => c._id.toString() === commentId,
    );
    if (!comment) return next(new ErrorHandler("Comment not found", 404));

    const reply = comment.replies.find(
      (r: any) => r._id.toString() === replyId,
    );
    if (!reply) return next(new ErrorHandler("Reply not found", 404));

    if (reply.user.toString() !== req.user._id.toString())
      return next(new ErrorHandler("Not authorized", 403));

    comment.replies = comment.replies.filter(
      (r: any) => r._id.toString() !== replyId,
    );
    await issue.save();

    res.json({ success: true });
  },
);

// Check and Mark Overdue Issues
export const checkAndMarkOverdue = async () => {
  const now = new Date();

  const overdueIssues = await IssueModel.find({
    status: { $nin: ["Resolved", "Closed"] },
    slaDeadline: { $lt: now },
    isOverdue: false,
  });

  const admins = await userModel.find({ role: "admin" });

  for (const issue of overdueIssues) {
    issue.isOverdue = true;
    await issue.save();

    for (const admin of admins) {
      await sendNotification({
        recipientId: admin._id.toString(),
        recipientEmail: admin.email,
        recipientName: admin.fullName,

        title: "Issue Overdue",
        message: `Issue "${issue.title}" is overdue.`,

        issueId: issue._id.toString(),
        issueTitle: issue.title,

        category: issue.category,
        status: issue.status,
        priority: issue.priorityLevel,

        type: "issueUpdates",
      });
    }
  }
};