import { Request, Response, NextFunction } from "express";
import { CatchAsyncError } from "./catchAsyncErrors";
import ErrorHandler from "../utils/ErrorHandler";
import jwt, { JwtPayload } from "jsonwebtoken";
import userModel from "../models/user.model";

// AUTHENTICATED USER

export const isAuthenticated = CatchAsyncError(
  async (req: Request, res: Response, next: NextFunction) => {
    const access_token = req.cookies.access_token as string;

    if (!access_token) {
      return next(
        new ErrorHandler("Please login to access this resource", 401),
      );
    }

    const decoded = jwt.verify(
      access_token,
      process.env.ACCESS_TOKEN_SECRET as string,
    ) as JwtPayload;

    if (!decoded) {
      return next(new ErrorHandler("Access token is not valid", 401));
    }

    const user = await userModel.findById(decoded.id);

    if (!user) {
      return next(new ErrorHandler("User not found", 401));
    }

    // IMPORTANT

    if (
      decoded.tokenVersion === undefined ||
      user.tokenVersion !== decoded.tokenVersion
    ) {
      return next(new ErrorHandler("Session expired", 401));
    }

    req.user = user;

    next();
  },
);

// AUTHORIZE ROLES

export const authorizeRoles = (...roles: string[]) => {
  return (req: Request, res: Response, next: NextFunction) => {
    if (!roles.includes(req.user?.role || "")) {
      return next(
        new ErrorHandler(
          `Role: ${req.user?.role} is not allowed to access this resource`,
          403,
        ),
      );
    }

    next();
  };
};
