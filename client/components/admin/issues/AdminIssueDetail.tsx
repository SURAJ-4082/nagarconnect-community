"use client";

import { useParams, useRouter } from "next/navigation";
import Image from "next/image";
import { useState } from "react";
import toast from "react-hot-toast";
import {
  useGetAllIssuesAdminQuery,
  useUpdateIssueAdminMutation,
  useGetAuditLogsQuery,
  useGetAllAdminsQuery,
} from "@/redux/api/adminApi";
import { useGetAllIssuesAdminQuery as useSingleIssue } from "@/redux/api/adminApi";
import {
  MdArrowBack,
  MdPerson,
  MdLocationOn,
  MdCategory,
  MdWarning,
  MdAccessTime,
} from "react-icons/md";
import { FaUserShield } from "react-icons/fa";

// We'll fetch single issue via admin issues endpoint filtered by id
// Better: use getSingleIssue if available, otherwise use issueApi
import { useGetIssueByIdQuery } from "@/redux/api/issueApi";

const statusOptions = [
  "Submitted",
  "Assigned",
  "In Progress",
  "Resolved",
  "Closed",
];

const departmentOptions = [
  "General",
  "Public Works",
  "Sanitation",
  "Water Department",
];

const priorityColors: Record<string, string> = {
  High: "bg-red-100 text-red-600",
  Medium: "bg-amber-100 text-amber-600",
  Low: "bg-green-100 text-green-600",
};

const statusColors: Record<string, string> = {
  Submitted: "bg-blue-100 text-blue-600",
  Assigned: "bg-purple-100 text-purple-600",
  "In Progress": "bg-amber-100 text-amber-600",
  Resolved: "bg-green-100 text-green-600",
  Closed: "bg-gray-100 text-gray-600",
};

export default function AdminIssueDetail() {
  const { id } = useParams();
  const router = useRouter();

  const { data, isLoading } = useGetIssueByIdQuery(id as string);
  const { data: adminsData } = useGetAllAdminsQuery(undefined);
  const { data: auditData } = useGetAuditLogsQuery(id as string);
  const [updateIssue, { isLoading: updating }] = useUpdateIssueAdminMutation();

  const [status, setStatus] = useState("");
  const [department, setDepartment] = useState("");
  const [assignedTo, setAssignedTo] = useState("");
  const [remark, setRemark] = useState("");
  const [saved, setSaved] = useState(false);

  if (isLoading)
    return (
      <div className="flex items-center justify-center h-64 text-textMuted">
        Loading issue...
      </div>
    );

  if (!data?.issue)
    return (
      <div className="text-center py-16 text-textMuted">Issue not found</div>
    );

  const issue = data.issue;

  const handleUpdate = async () => {
    try {
      await updateIssue({
        id: issue._id,
        ...(status && { status }),
        ...(department && { department }),
        ...(assignedTo && { assignedTo }),
        ...(remark && { remark }),
      }).unwrap();
      toast.success("Issue updated successfully");
      setSaved(true);
      setTimeout(() => setSaved(false), 3000);
    } catch {
      toast.error("Update failed");
    }
  };

  return (
    <div className="space-y-6 max-w-5xl">
      {/* Back */}
      <button
        onClick={() => router.back()}
        className="flex items-center gap-2 text-sm text-textMuted hover:text-textDark transition cursor-pointer"
      >
        <MdArrowBack size={18} />
        Back to Issues
      </button>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* ── LEFT — Issue Info ── */}
        <div className="lg:col-span-2 space-y-5">
          {/* Main card */}
          <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-6 space-y-4">
            {/* Title + badges */}
            <div>
              <div className="flex items-center gap-2 flex-wrap mb-2">
                {issue.priorityLevel && (
                  <span
                    className={`text-xs px-2.5 py-1 rounded-full font-medium ${priorityColors[issue.priorityLevel] || "bg-gray-100 text-gray-600"}`}
                  >
                    {issue.priorityLevel}
                  </span>
                )}
                <span
                  className={`text-xs px-2.5 py-1 rounded-full font-medium ${statusColors[issue.status] || "bg-gray-100 text-gray-600"}`}
                >
                  {issue.status}
                </span>
                {issue.isOverdue && (
                  <span className="text-xs px-2.5 py-1 rounded-full font-medium bg-red-100 text-red-600 flex items-center gap-1">
                    <MdWarning size={12} />
                    Overdue
                  </span>
                )}
              </div>
              <h1 className="text-xl font-bold text-textDark">{issue.title}</h1>
            </div>

            {/* Image */}
            {issue.image && (
              <div className="relative w-full h-56 rounded-xl overflow-hidden">
                <Image
                  src={issue.image}
                  alt={issue.title}
                  fill
                  className="object-cover"
                />
              </div>
            )}

            {/* Description */}
            <div>
              <p className="text-xs text-textMuted mb-1">Description</p>
              <p className="text-sm text-gray-700 leading-relaxed">
                {issue.description}
              </p>
            </div>

            {/* Meta grid */}
            <div className="grid grid-cols-2 gap-4 pt-2 border-t border-gray-50">
              <MetaItem
                icon={<MdCategory size={15} />}
                label="Category"
                value={issue.category}
              />
              <MetaItem
                icon={<MdCategory size={15} />}
                label="Department"
                value={issue.department}
              />
              <MetaItem
                icon={<MdLocationOn size={15} />}
                label="Location"
                value={issue.location || "Not specified"}
              />
              <MetaItem
                icon={<MdAccessTime size={15} />}
                label="Submitted"
                value={new Date(issue.createdAt).toLocaleDateString("en-US", {
                  year: "numeric",
                  month: "short",
                  day: "numeric",
                })}
              />
            </div>
          </div>

          {/* Citizen card */}
          {issue.citizen && (
            <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-5">
              <p className="text-xs text-textMuted mb-3 font-medium uppercase tracking-wide">
                Submitted By
              </p>
              <div className="flex items-center gap-3">
                <div className="relative w-10 h-10 rounded-full overflow-hidden bg-navyDark/10 flex-shrink-0">
                  {issue.citizen.avatar ? (
                    <Image
                      src={issue.citizen.avatar}
                      alt={issue.citizen.fullName}
                      fill
                      className="object-cover"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center">
                      <MdPerson size={20} className="text-navyMid" />
                    </div>
                  )}
                </div>
                <div>
                  <p className="text-sm font-semibold text-textDark">
                    {issue.citizen.fullName}
                  </p>
                  <p className="text-xs text-textMuted">
                    {issue.citizen.email}
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* Audit logs */}
          {auditData?.logs?.length > 0 && (
            <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-5">
              <p className="text-xs text-textMuted mb-3 font-medium uppercase tracking-wide">
                Activity Log
              </p>
              <div className="space-y-3">
                {auditData.logs.map((log: any) => (
                  <div key={log._id} className="flex items-start gap-3">
                    <div className="w-2 h-2 rounded-full bg-navyMid mt-1.5 flex-shrink-0" />
                    <div>
                      <p className="text-sm text-textDark">
                        <span className="font-medium">
                          {log.performedBy?.fullName || "System"}
                        </span>{" "}
                        — {log.action.replace("_", " ").toLowerCase()}
                      </p>
                      <p className="text-xs text-textMuted">
                        {new Date(log.createdAt).toLocaleDateString("en-US", {
                          month: "short",
                          day: "numeric",
                          hour: "2-digit",
                          minute: "2-digit",
                        })}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* ── RIGHT — Update Panel ── */}
        <div className="space-y-4">
          <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-5 space-y-4">
            <p className="text-sm font-semibold text-textDark">Update Issue</p>

            {/* Status */}
            <div>
              <label className="text-xs text-textMuted mb-1 block">
                Status
              </label>
              <select
                value={status || issue.status}
                onChange={(e) => setStatus(e.target.value)}
                className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-navyMid cursor-pointer"
              >
                {statusOptions.map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>
            </div>

            {/* Department */}
            <div>
              <label className="text-xs text-textMuted mb-1 block">
                Department
              </label>
              <select
                value={department || issue.department}
                onChange={(e) => setDepartment(e.target.value)}
                className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-navyMid cursor-pointer"
              >
                {departmentOptions.map((d) => (
                  <option key={d} value={d}>
                    {d}
                  </option>
                ))}
              </select>
            </div>

            {/* Assign to admin */}
            <div>
              <label className="text-xs text-textMuted mb-1 block">
                Assign To
              </label>
              <select
                value={
                  assignedTo ||
                  (issue.assignedTo?._id ?? issue.assignedTo ?? "")
                }
                onChange={(e) => setAssignedTo(e.target.value)}
                className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-navyMid cursor-pointer"
              >
                <option value="">Unassigned</option>
                {adminsData?.admins?.map((admin: any) => (
                  <option key={admin._id} value={admin._id}>
                    {admin.fullName}
                  </option>
                ))}
              </select>
            </div>

            {/* Remark */}
            <div>
              <label className="text-xs text-textMuted mb-1 block">
                Remark (optional)
              </label>
              <textarea
                value={remark}
                onChange={(e) => setRemark(e.target.value)}
                rows={3}
                placeholder="Add a note..."
                className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-navyMid resize-none"
              />
            </div>

            <button
              onClick={handleUpdate}
              disabled={updating}
              className="w-full bg-navyDark text-white py-2.5 rounded-lg text-sm hover:opacity-90 disabled:opacity-60 transition cursor-pointer"
            >
              {updating ? "Saving..." : saved ? "Saved ✓" : "Save Changes"}
            </button>
          </div>

          {/* SLA */}
          {issue.slaDeadline && (
            <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-4">
              <p className="text-xs text-textMuted mb-1">SLA Deadline</p>
              <p
                className={`text-sm font-medium ${
                  issue.isOverdue ? "text-red-500" : "text-textDark"
                }`}
              >
                {new Date(issue.slaDeadline).toLocaleDateString("en-US", {
                  month: "short",
                  day: "numeric",
                  hour: "2-digit",
                  minute: "2-digit",
                })}
              </p>
              {issue.isOverdue && (
                <p className="text-xs text-red-400 mt-0.5">
                  This issue is past its deadline
                </p>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function MetaItem({
  icon,
  label,
  value,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
}) {
  return (
    <div className="flex items-start gap-2">
      <span className="text-textMuted mt-0.5">{icon}</span>
      <div>
        <p className="text-xs text-textMuted">{label}</p>
        <p className="text-sm font-medium text-textDark">{value}</p>
      </div>
    </div>
  );
}
