"use client";

import { useState } from "react";
import { MdClose } from "react-icons/md";
import { FaCheckCircle } from "react-icons/fa";
import {
  useUpdateIssueAdminMutation,
  useGetAllAdminsQuery,
} from "@/redux/api/adminApi";
import { Badge, Avatar, statusColors, priorityColors } from "./issueHelpers";

export default function ManageModal({
  issue,
  onClose,
}: {
  issue: any;
  onClose: () => void;
}) {
  const [updateIssue, { isLoading }] = useUpdateIssueAdminMutation();
  const { data: adminsData } = useGetAllAdminsQuery(undefined);

  const [status, setStatus] = useState(issue.status);
  const [department, setDepartment] = useState(issue.department);
  const [assignedTo, setAssignedTo] = useState(issue.assignedTo?._id || "");
  const [assignedLocation, setAssignedLocation] = useState(
    issue.assignedLocation || "",
  );
  const [remark, setRemark] = useState("");
  const [success, setSuccess] = useState(false);

  const admins = adminsData?.admins || [];

  const hasChanged =
    status !== issue.status ||
    department !== issue.department ||
    assignedTo !== (issue.assignedTo?._id || "") ||
    assignedLocation !== (issue.assignedLocation || "") ||
    remark.trim() !== "";

  const handleUpdate = async () => {
    if (!hasChanged) return;
    await updateIssue({
      id: issue._id,
      status,
      department,
      assignedTo: assignedTo || null,
      assignedLocation,
      remark,
    });
    setSuccess(true);
    setTimeout(() => {
      setSuccess(false);
      onClose();
    }, 1200);
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto shadow-2xl">
        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100">
          <h2 className="text-lg font-semibold text-textDark">Manage Issue</h2>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-textDark transition"
          >
            <MdClose size={22} />
          </button>
        </div>

        <div className="p-6 space-y-5">
          <div className="bg-gray-50 rounded-xl p-4 space-y-3">
            {issue.images?.length > 0 && (
              <div className="grid grid-cols-2 gap-3">
                {issue.images.map((img: string, index: number) => (
                  <img
                    key={index}
                    src={img}
                    alt={`issue-${index}`}
                    className="w-full h-40 object-cover rounded-lg"
                  />
                ))}
              </div>
            )}
            <div className="flex items-start justify-between gap-4">
              <div>
                <h3 className="font-semibold text-textDark text-base">
                  {issue.title}
                </h3>
                <p className="text-xs text-textMuted capitalize mt-0.5">
                  {issue.category}
                </p>
              </div>
              <div className="flex gap-2 flex-shrink-0">
                <Badge
                  label={issue.priorityLevel || "—"}
                  colorClass={
                    priorityColors[issue.priorityLevel] ||
                    "bg-gray-100 text-gray-600"
                  }
                />
                <Badge
                  label={issue.status}
                  colorClass={
                    statusColors[issue.status] || "bg-gray-100 text-gray-600"
                  }
                />
              </div>
            </div>
            <p className="text-sm text-gray-600">{issue.description}</p>
            {issue.location && (
              <p className="text-xs text-textMuted">📍 {issue.location}</p>
            )}
            <div className="flex items-center gap-2 pt-1 border-t border-gray-200">
              <Avatar
                src={issue.citizen?.avatar}
                name={issue.citizen?.fullName}
              />
              <div>
                <p className="text-xs font-medium text-textDark">
                  {issue.citizen?.fullName}
                </p>
                <p className="text-xs text-textMuted">{issue.citizen?.email}</p>
              </div>
              <span className="ml-auto text-xs text-textMuted">
                {new Date(issue.createdAt).toLocaleDateString("en-US", {
                  month: "short",
                  day: "numeric",
                  year: "numeric",
                })}
              </span>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium text-textMuted mb-1.5">
                Status
              </label>
              <select
                value={status}
                onChange={(e) => setStatus(e.target.value)}
                className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm outline-none focus:border-navyMid"
              >
                {[
                  "Submitted",
                  "Assigned",
                  "In Progress",
                  "Resolved",
                  "Closed",
                ].map((s) => (
                  <option key={s}>{s}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-medium text-textMuted mb-1.5">
                Department
              </label>
              <select
                value={department}
                onChange={(e) => setDepartment(e.target.value)}
                className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm outline-none focus:border-navyMid"
              >
                {[
                  "Public Works",
                  "Sanitation",
                  "Water Department",
                  "General",
                  "Others",
                ].map((d) => (
                  <option key={d}>{d}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-medium text-textMuted mb-1.5">
                Assign To (Admin)
              </label>
              <select
                value={assignedTo}
                onChange={(e) => setAssignedTo(e.target.value)}
                className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm outline-none focus:border-navyMid"
              >
                <option value="">— Unassigned —</option>
                {admins.map((admin: any) => (
                  <option key={admin._id} value={admin._id}>
                    {admin.fullName} ({admin.email})
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-medium text-textMuted mb-1.5">
                Assigned Location
              </label>
              <input
                value={assignedLocation}
                onChange={(e) => setAssignedLocation(e.target.value)}
                placeholder="e.g. Kathmandu Ward 5"
                className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm outline-none focus:border-navyMid"
              />
            </div>

            <div className="sm:col-span-2">
              <label className="block text-xs font-medium text-textMuted mb-1.5">
                Remark (optional — included in citizen email)
              </label>
              <textarea
                value={remark}
                onChange={(e) => setRemark(e.target.value)}
                rows={3}
                placeholder="Add a note for the citizen..."
                className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm outline-none focus:border-navyMid resize-none"
              />
            </div>
          </div>
        </div>

        <div className="flex items-center justify-between px-6 py-4 border-t border-gray-100">
          <p className="text-xs text-textMuted">
            Citizen will be notified by email on save
          </p>
          <div className="flex gap-2">
            <button
              onClick={onClose}
              className="px-4 py-2 text-sm border border-gray-200 rounded-lg hover:bg-gray-50 transition"
            >
              Cancel
            </button>
            <button
              onClick={handleUpdate}
              disabled={!hasChanged || isLoading}
              className="flex items-center gap-1.5 px-4 py-2 text-sm bg-navyMid text-white rounded-lg hover:bg-navyDark transition disabled:opacity-50"
            >
              {success ? (
                <>
                  <FaCheckCircle size={14} /> Saved
                </>
              ) : isLoading ? (
                "Saving..."
              ) : (
                "Save Changes"
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
