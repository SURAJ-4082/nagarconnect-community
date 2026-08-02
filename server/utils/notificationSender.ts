import NotificationModel from "../models/notification.model";
import sendMail from "../utils/sendMail";
import { getIO } from "../socketServer";
import userModel from "../models/user.model";

interface NotificationParams {
  recipientId: string;
  recipientEmail: string;
  recipientName: string;

  title: string;
  message: string;

  issueId?: string;
  issueTitle?: string;

  category?: string;

  status?: string;

  priority?: string;

  description?: string;

  location?: string;

  images?: string[];

  /*
    USER PREFERENCE TYPE
  */

  type: "issueUpdates" | "comments" | "issueResolved" | "announcements";

  /*
    NOTIFICATION CATEGORY
  */

  notificationType?: "issue" | "announcement";

  previousStatus?: string;

  newStatus?: string;

  department?: string;

  assignedToName?: string;

  remark?: string;

  template?: "issue-notification" | "status-update-mail";
}

export const sendNotification = async ({
  recipientId,
  recipientEmail,
  recipientName,

  title,
  message,

  issueId,
  issueTitle,

  category,

  status,

  priority,

  description,

  location,

  images = [],

  type,

  notificationType = "issue",

  previousStatus,

  newStatus,

  department,

  assignedToName,

  remark,

  template = "issue-notification",
}: NotificationParams) => {
  /*
    GET USER
  */

  const recipient = await userModel.findById(recipientId);

  if (!recipient) return;

  /*
    CHECK USER NOTIFICATION PREFERENCES
  */

  const preferences = recipient.notificationPreferences;

  if (!preferences?.[type]) {
    return;
  }

  /*
    SAVE TO DATABASE
  */

  const notification = await NotificationModel.create({
    recipient: recipientId,

    title,

    message,

    issue: issueId || null,

    type: notificationType,

    isRead: false,
  });

  /*
    REALTIME SOCKET
  */

  try {
    const io = getIO();

    io.to(recipientId).emit("newNotification", {
      _id: notification._id.toString(),

      title,

      message,

      issueId: issueId || null,

      category: category || "",

      status: status || "",

      priority: priority || "",

      type: notificationType,

      isRead: false,

      createdAt: new Date(),
    });
  } catch (err) {
    console.log("Socket emit failed:", err);
  }

  /*
    EMAIL
  */

  try {
    /*
      DO NOT SEND EMAIL FOR ANNOUNCEMENTS
    */

    if (notificationType === "announcement") {
      return;
    }

    const isStatusUpdate = template === "status-update-mail";

    await sendMail({
      email: recipientEmail,

      subject: title,

      template,

      data: isStatusUpdate
        ? {
            fullName: recipientName,

            issueTitle: issueTitle || "",

            category: category || "",

            location: location || "",

            department: department || "",

            previousStatus: previousStatus || status,

            newStatus: newStatus || status,

            assignedTo: assignedToName || null,

            remark: remark || null,

            description: description || "",

            images: images || [],
          }
        : {
            fullName: recipientName,

            message,

            issueTitle: issueTitle || "",

            category: category || "",

            status: status || "",

            priority: priority || "",

            description: description || "",

            location: location || "",

            images: images || [],
          },
    });
  } catch (err) {
    console.log("Mail failed:", err);
  }
};
