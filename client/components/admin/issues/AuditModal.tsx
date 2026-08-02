"use client";

import { MdClose } from "react-icons/md";
import { FaHistory } from "react-icons/fa";
import { useGetAuditLogsQuery } from "@/redux/api/adminApi";
import { Badge, Avatar, statusColors } from "./issueHelpers";

export default function AuditModal({
  issueId,
  onClose,
}: {
  issueId: string;
  onClose: () => void;
}) {
  const { data, isLoading } = useGetAuditLogsQuery(issueId);
  const logs = data?.logs || [];

  const actionLabel: Record<string, string> = {
    ISSUE_CREATED: "Issue Created",
    ISSUE_UPDATED: "Issue Updated",
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl w-full max-w-lg max-h-[80vh] flex flex-col shadow-2xl">
        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100">
          <div className="flex items-center gap-2">
            <FaHistory className="text-navyMid" />
            <h2 className="text-lg font-semibold text-textDark">
              Audit History
            </h2>
          </div>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-textDark transition"
          >
            <MdClose size={22} />
          </button>
        </div>

        <div className="overflow-y-auto flex-1 p-6">
          {isLoading ? (
            <p className="text-center text-textMuted py-8">Loading logs...</p>
          ) : logs.length === 0 ? (
            <p className="text-center text-textMuted py-8">
              No audit logs found
            </p>
          ) : (
            <div className="space-y-4">
              {logs.map((log: any, i: number) => (
                <div key={log._id} className="flex gap-3">
                  <div className="flex flex-col items-center">
                    <div className="w-2.5 h-2.5 rounded-full bg-navyMid mt-1 flex-shrink-0" />
                    {i < logs.length - 1 && (
                      <div className="w-px flex-1 bg-gray-200 mt-1" />
                    )}
                  </div>
                  <div className="pb-4 flex-1">
                    <div className="flex items-center justify-between">
                      <p className="text-sm font-medium text-textDark">
                        {actionLabel[log.action] || log.action}
                      </p>
                      <span className="text-xs text-textMuted">
                        {new Date(log.createdAt).toLocaleString("en-US", {
                          month: "short",
                          day: "numeric",
                          hour: "2-digit",
                          minute: "2-digit",
                        })}
                      </span>
                    </div>
                    <div className="flex items-center gap-1.5 mt-1">
                      <Avatar
                        src={log.performedBy?.avatar}
                        name={log.performedBy?.fullName}
                      />
                      <span className="text-xs text-textMuted">
                        {log.performedBy?.fullName || "System"}
                      </span>
                    </div>
                    {log.action === "ISSUE_UPDATED" && log.previousValue && (
                      <div className="mt-2 bg-gray-50 rounded-lg p-3 space-y-1.5">
                        {log.previousValue.status !== log.newValue?.status && (
                          <div className="flex items-center gap-2 text-xs">
                            <span className="text-textMuted w-20">Status</span>
                            <Badge
                              label={log.previousValue.status}
                              colorClass={
                                statusColors[log.previousValue.status] ||
                                "bg-gray-100 text-gray-600"
                              }
                            />
                            <span className="text-gray-300">→</span>
                            <Badge
                              label={log.newValue?.status}
                              colorClass={
                                statusColors[log.newValue?.status] ||
                                "bg-gray-100 text-gray-600"
                              }
                            />
                          </div>
                        )}
                        {log.previousValue.department !==
                          log.newValue?.department && (
                          <div className="flex items-center gap-2 text-xs">
                            <span className="text-textMuted w-20">
                              Department
                            </span>
                            <span className="text-gray-500">
                              {log.previousValue.department}
                            </span>
                            <span className="text-gray-300">→</span>
                            <span className="text-textDark font-medium">
                              {log.newValue?.department}
                            </span>
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
