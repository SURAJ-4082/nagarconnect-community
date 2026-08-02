import mongoose, { Schema, Document, Model, Types } from "mongoose";

/* ============================= */
/* INTERFACES */
/* ============================= */

interface IReply {
  user: Types.ObjectId;
  text: string;
  createdAt: Date;
}

interface IComment {
  user: Types.ObjectId;
  text: string;
  replies: IReply[];
  createdAt: Date;
}

export interface IIssue extends Document {
  title: string;
  description: string;
  category: string;

  citizen: Types.ObjectId;
  assignedTo?: Types.ObjectId;
  assignedLocation?: string;

  urgency: number;
  severity: number;
  publicImpact: number;

  location?: string;

  locationCoords?: {
    lat: number;
    lng: number;
  };

  images?: string[];

  priorityScore: number;
  priorityLevel: "Low" | "Medium" | "High";

  userSelectedPriority?: "Low" | "Medium" | "High" | null;

  // AI Prediction
  aiPriorityLevel?: "Low" | "Medium" | "High" | null;
  aiPriorityScore?: number | null;

  aiCategory?: string | null;
  aiCategoryConfidence?: number | null;

  status:
    | "Submitted"
    | "Assigned"
    | "In Progress"
    | "Resolved"
    | "Closed";

  department:
    | "Public Works"
    | "Sanitation"
    | "Water Department"
    | "Fire Department"
    | "Health Department"
    | "Electricity Department"
    | "General"
    | "Others";

  isOverdue: boolean;
  slaDeadline: Date;

  createdBy: Types.ObjectId;

  likes: Types.ObjectId[];
  comments: IComment[];

  createdAt: Date;
  updatedAt: Date;
}

/* ============================= */
/* COMMENT SCHEMA */
/* ============================= */

const replySchema = new Schema<IReply>({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
  },
  text: {
    type: String,
    required: true,
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

const commentSchema = new Schema<IComment>({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
  },
  text: {
    type: String,
    required: true,
  },
  replies: [replySchema],
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

/* ============================= */
/* ISSUE SCHEMA */
/* ============================= */

const issueSchema = new Schema<IIssue>(
  {
    title: {
      type: String,
      required: true,
      trim: true,
    },

    description: {
      type: String,
      required: true,
      trim: true,
    },

    category: {
      type: String,
      required: true,
    },

    citizen: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    assignedTo: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      default: null,
    },

    assignedLocation: {
      type: String,
      default: null,
    },

    likes: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
      },
    ],

    comments: [commentSchema],

    urgency: {
      type: Number,
      required: true,
      min: 1,
      max: 5,
    },

    severity: {
      type: Number,
      required: true,
      min: 1,
      max: 5,
    },

    publicImpact: {
      type: Number,
      required: true,
      min: 1,
      max: 5,
    },

    location: {
      type: String,
      default: "",
    },

    locationCoords: {
      lat: {
        type: Number,
        default: null,
      },
      lng: {
        type: Number,
        default: null,
      },
    },

    images: [
      {
        type: String,
      },
    ],

    priorityScore: {
      type: Number,
      default: 0,
    },

    priorityLevel: {
      type: String,
      enum: ["Low", "Medium", "High"],
      default: "Low",
    },

    userSelectedPriority: {
      type: String,
      enum: ["Low", "Medium", "High"],
      default: null
    },

    /* =============================
       AI Fields
    ============================== */

    aiPriorityLevel: {
      type: String,
      enum: ["Low", "Medium", "High"],
      default: null,
    },

    aiPriorityScore: {
      type: Number,
      default: null,
    },

    aiCategory: {
      type: String,
      default: null,
    },

    aiCategoryConfidence: {
      type: Number,
      default: null,
    },

    /* =============================
       Issue Status
    ============================== */

    status: {
      type: String,
      enum: [
        "Submitted",
        "Assigned",
        "In Progress",
        "Resolved",
        "Closed",
      ],
      default: "Submitted",
    },

    /* =============================
       Department
    ============================== */

    department: {
      type: String,
      enum: [
        "Public Works",
        "Sanitation",
        "Water Department",
        "Fire Department",
        "Health Department",
        "Electricity Department",
        "General",
        "Others",
      ],
      default: "General",
    },

    isOverdue: {
      type: Boolean,
      default: false,
    },

    slaDeadline: {
      type: Date,
    },

    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
  },
  {
    timestamps: true,
  }
);

/* ============================= */
/* MODEL */
/* ============================= */

const IssueModel: Model<IIssue> =
  mongoose.models.Issue ||
  mongoose.model<IIssue>("Issue", issueSchema);

export default IssueModel;