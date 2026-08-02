"use client";

import { MdOutlineOpenInNew } from "react-icons/md";
import { FaHistory } from "react-icons/fa";
import {
  Badge,
  Avatar,
  statusColors,
  priorityColors,
  VerifiedBadge,
} from "./issueHelpers";

interface Props {
  issues: any[];
  isLoading: boolean;
  onManage: (issue: any) => void;
  onAudit: (id: string) => void;
}

export default function IssueTable({
  issues,
  isLoading,
  onManage,
  onAudit,
}: Props) {
  if (isLoading)
    return (
      <div className="p-12 text-center text-textMuted">Loading issues...</div>
    );
  if (issues.length === 0)
    return (
      <div className="p-12 text-center text-textMuted">No issues found</div>
    );

  return (
    <div className="overflow-x-auto">
      <table className="w-full text-sm">
        <thead>
          <tr className="bg-gray-50 border-b border-gray-100 text-textMuted text-xs uppercase tracking-wide">
            <th className="text-left px-4 py-3">Issue</th>
            <th className="text-left px-4 py-3">Reported By</th>
            <th className="text-center px-4 py-3">Priority</th>
            <th className="text-center px-4 py-3">AI Priority</th>
            <th className="text-center px-4 py-3">Status</th>
            <th className="text-left px-4 py-3">Department</th>
            <th className="text-left px-4 py-3">Assigned To</th>
            <th className="text-center px-4 py-3">Date</th>
            <th className="text-center px-4 py-3">Actions</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-50">
          {issues.map((issue: any) => (
            <tr key={issue._id} className="hover:bg-gray-50/50 transition">
              <td className="px-4 py-3">
                <p className="font-medium text-textDark line-clamp-1">
                  {issue.title}
                </p>
                <p className="text-xs text-textMuted capitalize">
                  {issue.category}
                </p>
              </td>
              <td className="px-4 py-3">
                <div className="flex items-center gap-2">
                  <Avatar
                    src={issue.citizen?.avatar}
                    name={issue.citizen?.fullName}
                  />
                  <div>
                    <p className="text-xs font-medium text-textDark leading-none flex items-center gap-1">
                      {issue.citizen?.fullName || "—"}
                      <VerifiedBadge role={issue.citizen?.role} />
                    </p>
                    <p className="text-xs text-textMuted">
                      {issue.citizen?.email}
                    </p>
                  </div>
                </div>
              </td>
              <td className="px-4 py-3 text-center">
                <Badge
                  label={issue.userSelectedPriority || "Auto Detect"}
                  colorClass={
                    priorityColors[issue.userSelectedPriority || "Low"] ||
                    "bg-gray-100 text-gray-600"
                  }
                />
              </td>

              <td className="px-4 py-3 text-center">
                {issue.aiPriorityLevel ? (
                  <div className="flex flex-col items-center gap-2">
                    <Badge
                    label={issue.aiPriorityLevel}
                    colorClass={
                      priorityColors[issue.aiPriorityLevel] ||
                      "bg-gray-100 text-gray-600"
                    }
                  />

                  {typeof issue.aiPriorityScore === "number" && (
                    <span className="rounded-md bg-blue-50 px-2 py-1 text-xs font-semibold text-blue-700 border border-blue-200">
                      Score: {issue.aiPriorityScore.toFixed(0)}
                    </span>
                  )}
                </div>
                ) : (
                  <span className="text-xs text-gray-300">—</span>
                )}
              </td>


              <td className="px-4 py-3 text-center">
                <Badge
                  label={issue.status}
                  colorClass={
                    statusColors[issue.status] || "bg-gray-100 text-gray-600"
                  }
                />
              </td>
              <td className="px-4 py-3 text-xs text-textDark">
                {issue.department}
              </td>
              <td className="px-4 py-3">
                {issue.assignedTo ? (
                  <div className="flex items-center gap-1.5">
                    <Avatar
                      src={issue.assignedTo.avatar}
                      name={issue.assignedTo.fullName}
                    />
                    <span className="text-xs text-textDark">
                      {issue.assignedTo.fullName}
                    </span>
                  </div>
                ) : (
                  <span className="text-xs text-gray-300">Unassigned</span>
                )}
              </td>
              <td className="px-4 py-3 text-center text-xs text-textMuted">
                {new Date(issue.createdAt).toLocaleDateString("en-US", {
                  month: "short",
                  day: "numeric",
                  year: "numeric",
                })}
              </td>
              <td className="px-4 py-3">
                <div className="flex items-center justify-center gap-1.5">
                  <button
                    onClick={() => onManage(issue)}
                    className="flex items-center gap-1 text-xs bg-navyMid text-white px-2.5 py-1.5 rounded-lg hover:bg-navyDark transition"
                  >
                    <MdOutlineOpenInNew size={13} />
                    Manage
                  </button>
                  <button
                    onClick={() => onAudit(issue._id)}
                    className="flex items-center gap-1 text-xs border border-gray-200 text-textMuted px-2.5 py-1.5 rounded-lg hover:border-navyMid hover:text-navyMid transition"
                  >
                    <FaHistory size={11} />
                    Logs
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}