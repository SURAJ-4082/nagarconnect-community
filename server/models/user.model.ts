import mongoose, { Document, Model, Schema } from "mongoose";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

import "dotenv/config";

const emailRegexPattern: RegExp = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export interface IUser extends Document {
  fullName: string;
  userName?: string;
  email: string;
  address?: string;
  phoneNumber?: string;
  nidNumber?: string;
  password?: string;
  avatar?: string;
  role: string;
  isVerified: boolean;
  googleId?: string;
  isProfileComplete: boolean;

  tokenVersion: number;

  notificationPreferences: {
    issueUpdates: boolean;
    comments: boolean;
    issueResolved: boolean;
    announcements: boolean;
  };

  resetPasswordToken?: string;
  resetPasswordExpire?: Date;

  issue: [];

  comparePassword(enteredPassword: string): Promise<boolean>;

  SignAccessToken(): string;

  SignRefreshToken(): string;
}

const userSchema: Schema<IUser> = new mongoose.Schema(
  {
    fullName: {
      type: String,
      required: [true, "Please enter your full name"],
    },

    userName: {
      type: String,
      required: false,
    },

    email: {
      type: String,
      required: [true, "Please enter your email"],

      validate: {
        validator: function (value: string) {
          return emailRegexPattern.test(value);
        },

        message: "Please enter a valid email",
      },

      unique: true,
    },

    address: {
      type: String,
      required: false,
    },

    phoneNumber: {
      type: String,
      required: false,
    },

    nidNumber: {
      type: String,
      required: false,
      unique: false,
      sparse: true,
    },

    password: {
      type: String,
      minlength: [6, "Password must be at least 6 characters"],
      select: false,
    },

    avatar: {
      type: String,
      default: "",
    },

    role: {
      type: String,
      enum: ["user", "admin"],
      default: "user",
    },

    isVerified: {
      type: Boolean,
      default: false,
    },

    googleId: {
      type: String,
      default: null,
    },

    isProfileComplete: {
      type: Boolean,
      default: false,
    },

    tokenVersion: {
      type: Number,
      default: 0,
    },

    notificationPreferences: {
      issueUpdates: {
        type: Boolean,
        default: true,
      },

      comments: {
        type: Boolean,
        default: true,
      },

      issueResolved: {
        type: Boolean,
        default: true,
      },

      announcements: {
        type: Boolean,
        default: true,
      },
    },

    issue: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Issue",
      },
    ],

    resetPasswordToken: String,

    resetPasswordExpire: Date,
  },

  { timestamps: true },
);

// HASH PASSWORD

userSchema.pre<IUser>("save", async function () {
  if (!this.isModified("password")) return;

  if (this.password) {
    this.password = await bcrypt.hash(this.password, 10);
  }
});

// ACCESS TOKEN

userSchema.methods.SignAccessToken = function () {
  return jwt.sign(
    {
      id: this._id,
      tokenVersion: this.tokenVersion,
    },
    process.env.ACCESS_TOKEN_SECRET || "",
    {
      expiresIn: "5m",
    },
  );
};

userSchema.methods.SignRefreshToken = function () {
  return jwt.sign(
    {
      id: this._id,
      tokenVersion: this.tokenVersion,
    },
    process.env.REFRESH_TOKEN_SECRET || "",
    {
      expiresIn: "3d",
    },
  );
};

// COMPARE PASSWORD

userSchema.methods.comparePassword = async function (enteredPassword: string) {
  if (!this.password) return false;

  return await bcrypt.compare(enteredPassword, this.password);
};

const userModel: Model<IUser> = mongoose.model("User", userSchema);

export default userModel;
