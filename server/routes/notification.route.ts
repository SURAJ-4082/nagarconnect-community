import express from "express";
import { isAuthenticated } from "../middleware/auth";
import NotificationModel from "../models/notification.model";

const notificationRouter = express.Router();

// Get my notifications
notificationRouter.get("/my", isAuthenticated, async (req: any, res) => {
  const notifications = await NotificationModel.find({
    recipient: req.user._id,
  })
    .sort({ createdAt: -1 })
    .limit(50);

  res.json({ success: true, notifications });
});

// Mark one as read
notificationRouter.put("/:id/read", isAuthenticated, async (req: any, res) => {
  await NotificationModel.findByIdAndUpdate(req.params.id, { isRead: true });
  res.json({ success: true });
});

// Mark all as read
notificationRouter.put("/read-all", isAuthenticated, async (req: any, res) => {
  await NotificationModel.updateMany(
    { recipient: req.user._id, isRead: false },
    { isRead: true },
  );
  res.json({ success: true });
});

export default notificationRouter;
