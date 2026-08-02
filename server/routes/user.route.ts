  import express from "express";
  import passport from "../utils/passport";
  import {
    registrationUser,
    activateUser,
    loginUser,
    logoutUser,
    updateAccessToken,
    getUserInfo,
    updateUserInfo,
    updatePassword,
    updateProfilePicture,
    forgotPassword,
    resetPassword,
    deleteUserAccount,
    googleAuthCallback,
    completeGoogleProfile,
    updateNotificationPreferences,
    logoutAllDevices,
    resetPreferences,
  } from "../controllers/user.controller";
  import { isAuthenticated } from "../middleware/auth";

  const userRouter = express.Router();

  // Existing routes
  userRouter.post("/registration", registrationUser);
  userRouter.post("/activate-user", activateUser);
  userRouter.post("/login", loginUser);
  userRouter.get("/logout", isAuthenticated, logoutUser);
  userRouter.get("/refresh", updateAccessToken);
  userRouter.get("/me", isAuthenticated, getUserInfo);
  userRouter.put("/update-user-info", isAuthenticated, updateUserInfo);
  userRouter.put("/update-user-password", isAuthenticated, updatePassword);
  userRouter.put("/update-avatar", isAuthenticated, updateProfilePicture);
  userRouter.post("/forgot-password", forgotPassword);
  userRouter.put("/reset-password", resetPassword);
  userRouter.delete("/delete-me", isAuthenticated, deleteUserAccount);
  // userRouter.get("/my-stats", isAuthenticated, getMyStats);

  // Google OAuth routes
  userRouter.get(
    "/google",
    passport.authenticate("google", { scope: ["profile", "email"] }),
  );

  userRouter.get(
    "/google/callback",
    passport.authenticate("google", {
      failureRedirect: "http://localhost:3000/auth/login",
      session: false,
    }),
    googleAuthCallback,
  );

  // Complete profile (for Google users)
  userRouter.put("/complete-profile", isAuthenticated, completeGoogleProfile);
  userRouter.put(
    "/notification-settings",
    isAuthenticated,
    updateNotificationPreferences,
  );

  userRouter.post("/logout-all", isAuthenticated, logoutAllDevices);

  userRouter.put("/reset-preferences", isAuthenticated, resetPreferences);

  export default userRouter;
