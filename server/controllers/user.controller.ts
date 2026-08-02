import "dotenv/config";
import { Request, Response, NextFunction } from "express";
import userModel, { IUser } from "../models/user.model";
import ErrorHandler from "../utils/ErrorHandler";
import { CatchAsyncError } from "../middleware/catchAsyncErrors";
import {
  sendToken,
  accessTokenOptions,
  refreshTokenOptions,
} from "../utils/jwt";
import jwt, { JwtPayload, Secret } from "jsonwebtoken";
import ejs from "ejs";
import path from "path";
import sendMail from "../utils/sendMail";
import passport from "../utils/passport";
import { sendNotification } from "../utils/notificationSender";
import IssueModel from "../models/issue.model";

// Interface for Registration Body
interface IRegistrationBody {
  fullName: string;
  userName: string;
  email: string;
  address: string;
  phoneNumber: string;
  nidNumber: string;
  password: string;
}

// 1. Register User (Send OTP)
export const registrationUser = CatchAsyncError(
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const {
        fullName,
        userName,
        email,
        address,
        phoneNumber,
        nidNumber,
        password,
        confirmPassword,
      } = req.body;

      if (password !== confirmPassword) {
        return next(new ErrorHandler("Passwords do not match", 400));
      }

      const isEmailExist = await userModel.findOne({ email });
      if (isEmailExist) {
        return next(new ErrorHandler("Email already exists", 400));
      }

      const isNidExist = await userModel.findOne({ nidNumber });
      if (isNidExist) {
        return next(new ErrorHandler("Nid number already exists", 400));
      }

      const user: IRegistrationBody = {
        fullName,
        userName,
        email,
        address,
        phoneNumber,
        nidNumber,
        password,
      };

      const activationToken = createActivationToken(user);
      const activationCode = activationToken.activationCode;

      const data = {
        user: { name: `${fullName}` },
        activationCode,
      };

      await sendMail({
        email,
        subject: "Activate your account",
        template: "activation-mail",
        data,
      });

      res.status(201).json({
        success: true,
        message: `Please check your email: ${email} to activate your account.`,
        activationToken: activationToken.token,
      });
    } catch (error: any) {
      return next(new ErrorHandler(error.message, 400));
    }
  },
);

// Helper: Create Activation Token
interface IActivationToken {
  token: string;
  activationCode: string;
}

const createActivationToken = (user: IRegistrationBody): IActivationToken => {
  const activationCode = Math.floor(100000 + Math.random() * 900000).toString();

  const token = jwt.sign(
    { user, activationCode },
    process.env.ACTIVATION_SECRET as Secret,
    {
      expiresIn: "5m",
    },
  );

  return { token, activationCode };
};

// 2. Activate User
interface IActivationRequest {
  activation_token: string;
  activation_code: string;
}

export const activateUser = CatchAsyncError(
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { activation_token, activation_code } =
        req.body as IActivationRequest;

      const newUser: { user: IRegistrationBody; activationCode: string } =
        jwt.verify(
          activation_token,
          process.env.ACTIVATION_SECRET as string,
        ) as { user: IRegistrationBody; activationCode: string };

      if (newUser.activationCode !== activation_code) {
        return next(new ErrorHandler("Invalid activation code", 400));
      }

      const {
        fullName,
        userName,
        email,
        address,
        phoneNumber,
        nidNumber,
        password,
      } = newUser.user;
      const existUser = await userModel.findOne({ email });

      if (existUser) {
        return next(new ErrorHandler("Email already exists", 400));
      }

      const existNid = await userModel.findOne({ nidNumber });

      if (existNid) {
        return next(new ErrorHandler("NID already exists", 400));
      }

      const user = await userModel.create({
        fullName,
        userName,
        email,
        address,
        phoneNumber,
        nidNumber,
        password,
      });

      res.status(201).json({
        success: true,
      });
    } catch (error: any) {
      return next(new ErrorHandler(error.message, 400));
    }
  },
);

// 3. Login User
interface ILoginRequest {
  email: string;
  password: string;
}

export const loginUser = CatchAsyncError(
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { email, password } = req.body as ILoginRequest;

      if (!email || !password) {
        return next(new ErrorHandler("Please enter email and password", 400));
      }

      const user = await userModel.findOne({ email }).select("+password");

      if (!user) {
        return next(new ErrorHandler("Invalid email or password", 400));
      }

      const isPasswordMatch = await user.comparePassword(password);

      if (!isPasswordMatch) {
        return next(new ErrorHandler("Invalid email or password", 400));
      }

      user.password = undefined as any;

      sendToken(user, 200, res);
    } catch (error: any) {
      return next(new ErrorHandler(error.message, 400));
    }
  },
);

// 4. Logout User
export const logoutUser = CatchAsyncError(
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      // Just clear cookies (No Redis)
      res.cookie("access_token", "", { maxAge: 1 });
      res.cookie("refresh_token", "", { maxAge: 1 });

      res.status(200).json({
        success: true,
        message: "Logged out successfully",
      });
    } catch (error: any) {
      return next(new ErrorHandler(error.message, 400));
    }
  },
);

// 5. Update Access Token (Refresh)
export const updateAccessToken = CatchAsyncError(
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const refresh_token = req.cookies.refresh_token as string;

      const decoded = jwt.verify(
        refresh_token,
        process.env.REFRESH_TOKEN_SECRET as string,
      ) as JwtPayload;

      if (!decoded) {
        return next(new ErrorHandler("Could not refresh token", 400));
      }

      const user = await userModel.findById(decoded.id);

      if (!user) {
        return next(new ErrorHandler("User not found", 400));
      }

      // IMPORTANT

      if (user.tokenVersion !== decoded.tokenVersion) {
        return next(new ErrorHandler("Session expired", 401));
      }

      const accessToken = user.SignAccessToken();

      const refreshToken = user.SignRefreshToken();

      req.user = user;

      res.cookie("access_token", accessToken, accessTokenOptions);

      res.cookie("refresh_token", refreshToken, refreshTokenOptions);

      res.status(200).json({
        success: true,
        accessToken,
      });
    } catch (error: any) {
      return next(new ErrorHandler(error.message, 400));
    }
  },
);

// 6. Get User Info
export const getUserInfo = CatchAsyncError(
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const userId = req.user?._id;
      const user = await userModel.findById(userId);

      res.status(200).json({
        success: true,
        user,
      });
    } catch (error: any) {
      return next(new ErrorHandler(error.message, 400));
    }
  },
);

// 7. Update User Info
interface IUpdateUserInfo {
  fullName?: string;
  address?: string;
  phoneNumber?: string;
}

export const updateUserInfo = CatchAsyncError(
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { fullName, address, phoneNumber } = req.body as IUpdateUserInfo;

      const user = await userModel.findById(req.user?._id);

      if (!user) {
        return next(new ErrorHandler("User not found", 400));
      }

      if (fullName !== undefined) {
        user.fullName = fullName;
      }

      if (address !== undefined) {
        user.address = address;
      }

      if (phoneNumber !== undefined) {
        user.phoneNumber = phoneNumber;
      }

      await user.save();

      res.status(200).json({
        success: true,
        user,
      });
    } catch (error: any) {
      return next(new ErrorHandler(error.message, 400));
    }
  },
);

// 8. Update User Password
interface IUpdatePassword {
  oldPassword: string;
  newPassword: string;
}

export const updatePassword = CatchAsyncError(
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { oldPassword, newPassword } = req.body as IUpdatePassword;

      if (!oldPassword || !newPassword) {
        return next(
          new ErrorHandler("Please provide old and new password", 400),
        );
      }

      const user = (await userModel
        .findById(req.user?._id)
        .select("+password")) as IUser | null;

      if (!user || !user.password) {
        return next(new ErrorHandler("Invalid user", 400));
      }

      const isPasswordMatch = await user.comparePassword(oldPassword);

      if (!isPasswordMatch) {
        return next(new ErrorHandler("Invalid old password", 400));
      }

      user.password = newPassword;
      await user.save();

      res.status(200).json({
        success: true,
        message: "Password updated successfully",
        user,
      });
    } catch (error: any) {
      return next(new ErrorHandler(error.message, 400));
    }
  },
);

// 9. Update Profile Picture
interface IUpdateProfilePicture {
  avatar: string;
}

export const updateProfilePicture = CatchAsyncError(
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { avatar } = req.body as IUpdateProfilePicture;
      const userId = req.user?._id;

      const user = await userModel.findById(userId);

      if (!user) {
        return next(new ErrorHandler("User not found", 400));
      }

      // Directly save the Base64 string to the database
      if (avatar !== undefined) {
        user.avatar = avatar;
      }

      await user.save();

      res.status(200).json({
        success: true,
        user,
      });
    } catch (error: any) {
      return next(new ErrorHandler(error.message, 400));
    }
  },
);

// 10. Forgot Password
export const forgotPassword = CatchAsyncError(
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { email } = req.body;
      const user = await userModel.findOne({ email });
      if (!user) {
        return next(new ErrorHandler("User not found", 404));
      }

      const resetCode = Math.floor(100000 + Math.random() * 900000).toString();
      user.resetPasswordToken = resetCode;
      user.resetPasswordExpire = new Date(Date.now() + 5 * 60 * 1000); // 5 mins
      await user.save();

      const data = {
        user: { name: user.fullName },
        resetCode,
      };

      try {
        await sendMail({
          email: user.email,
          subject: "Reset Your Password",
          template: "reset-password-mail",
          data,
        });
        res.status(200).json({
          success: true,
          message: `Reset code sent to ${user.email}.`,
        });
      } catch (error: any) {
        user.resetPasswordToken = undefined;
        user.resetPasswordExpire = undefined;
        await user.save();
        return next(new ErrorHandler(error.message, 500));
      }
    } catch (error: any) {
      return next(new ErrorHandler(error.message, 500));
    }
  },
);

// 11. Reset Password
export const resetPassword = CatchAsyncError(
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { resetCode, newPassword } = req.body;

      // Find user with this token and check if token is not expired
      const user = await userModel.findOne({
        resetPasswordToken: resetCode,
        resetPasswordExpire: { $gt: Date.now() },
      });

      if (!user) {
        return next(new ErrorHandler("Invalid or expired reset code", 400));
      }

      user.password = newPassword;
      user.resetPasswordToken = undefined;
      user.resetPasswordExpire = undefined;

      await user.save();

      res.status(200).json({
        success: true,
        message: "Password reset successfully. You can now log in.",
      });
    } catch (error: any) {
      return next(new ErrorHandler(error.message, 500));
    }
  },
);

// 12. Delete User Account
export const deleteUserAccount = CatchAsyncError(
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const userId = req.user?._id;

      const user = await userModel.findById(userId);

      if (!user) {
        return next(new ErrorHandler("User not found", 404));
      }

      await user.deleteOne();

      res.clearCookie("access_token");
      res.clearCookie("refresh_token");

      res.status(200).json({
        success: true,
        message: "Account deleted successfully",
      });
    } catch (error: any) {
      return next(new ErrorHandler(error.message, 400));
    }
  },
);

// 13. Google OAuth Callback Handler
export const googleAuthCallback = CatchAsyncError(
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const user = req.user as IUser;

      const accessToken = user.SignAccessToken();

      const refreshToken = user.SignRefreshToken();

      res.cookie("access_token", accessToken, accessTokenOptions);

      res.cookie("refresh_token", refreshToken, refreshTokenOptions);

      if (!user.isProfileComplete) {
        return res.redirect("http://localhost:3000/auth/complete-profile");
      }

      return res.redirect("http://localhost:3000/dashboard");
    } catch (error: any) {
      return next(new ErrorHandler(error.message, 400));
    }
  },
);

// 14. Complete Google Profile
export const completeGoogleProfile = CatchAsyncError(
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { userName, address, phoneNumber, nidNumber } = req.body;
      const userId = req.user?._id;

      if (!userName || !address || !phoneNumber || !nidNumber) {
        return next(new ErrorHandler("All fields are required", 400));
      }

      if (nidNumber) {
        const isNidExist = await userModel.findOne({
          nidNumber,
          _id: { $ne: userId },
        });

        if (isNidExist) {
          return next(new ErrorHandler("NID number already exists", 400));
        }
      }

      const user = await userModel.findById(userId);

      if (!user) {
        return next(new ErrorHandler("User not found", 400));
      }

      user.userName = userName;
      user.address = address;
      user.phoneNumber = phoneNumber;
      user.nidNumber = nidNumber;
      user.isProfileComplete = true;

      await user.save();

      res.status(200).json({
        success: true,
        user,
      });
    } catch (error: any) {
      return next(new ErrorHandler(error.message, 400));
    }
  },
);

// GET /auth/my-stats
// export const getMyStats = CatchAsyncError(async (req, res, next) => {
//   const userId = req.user?._id;

//   const total = await issueModel.countDocuments({ createdBy: userId });
//   const resolved = await issueModel.countDocuments({
//     createdBy: userId,
//     status: "resolved",
//   });
//   const active = await issueModel.countDocuments({
//     createdBy: userId,
//     status: { $in: ["pending", "in-progress"] },
//   });

//   res.status(200).json({ success: true, stats: { total, resolved, active } });
// });

// 15. Update Notification Preferences
export const updateNotificationPreferences = CatchAsyncError(
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const user = await userModel.findById(req.user?._id);

      if (!user) {
        return next(new ErrorHandler("User not found", 404));
      }

      user.notificationPreferences = {
        issueUpdates: req.body.issueUpdates,

        comments: req.body.comments,

        issueResolved: req.body.issueResolved,

        announcements: req.body.announcements,
      };

      await user.save();

      res.status(200).json({
        success: true,
        preferences: user.notificationPreferences,
      });
    } catch (error: any) {
      return next(new ErrorHandler(error.message, 400));
    }
  },
);

/* LOGOUT ALL DEVICES */

export const logoutAllDevices = CatchAsyncError(
  async (req: Request, res: Response, next: NextFunction) => {
    const user = await userModel.findById(req.user?._id);

    if (!user) {
      return next(new ErrorHandler("User not found", 404));
    }

    user.tokenVersion += 1;

    await user.save();

    res.cookie("access_token", "", {
      maxAge: 1,
    });

    res.cookie("refresh_token", "", {
      maxAge: 1,
    });

    res.status(200).json({
      success: true,
      message: "Logged out from all devices",
    });
  },
);

/* RESET PREFERENCES */

export const resetPreferences = CatchAsyncError(
  async (req: Request, res: Response, next: NextFunction) => {
    const user = await userModel.findById(req.user?._id);

    if (!user) {
      return res.status(404).json({
        success: false,
      });
    }

    user.notificationPreferences = {
      issueUpdates: true,
      comments: true,
      issueResolved: true,
      announcements: true,
    };

    await user.save();

    res.status(200).json({
      success: true,
      message: "Preferences reset successfully",
    });
  },
);
