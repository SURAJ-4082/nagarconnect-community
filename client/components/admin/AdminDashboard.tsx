"use client";

import { useState } from "react";
import { useGetAdminStatsQuery } from "@/redux/api/adminApi";
import {
  MdPeople,
  MdReport,
  MdCheckCircle,
  MdFileDownload,
} from "react-icons/md";
import { FaClock } from "react-icons/fa";
import ExportModal from "@/components/admin/export/ExportModal";

export default function AdminDashboard() {
  const { data, isLoading } = useGetAdminStatsQuery(undefined);
  const [showExport, setShowExport] = useState(false);

  if (isLoading)
    return (
      <div className="flex items-center justify-center h-64 text-textMuted">
        Loading dashboard...
      </div>
    );

  const stats = data;

  const totalStatusCount =
    (Object.values(stats?.issueStatus || {}) as number[]).reduce(
      (a, b) => a + b,
      0,
    ) || 1;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-textDark">Admin Dashboard</h1>
          <p className="text-sm text-textMuted mt-0.5">
            Overview of NagarConnect platform
          </p>
        </div>
        <button
          onClick={() => setShowExport(true)}
          className="flex items-center gap-2 px-4 py-2 bg-navyDark text-white text-sm rounded-lg hover:opacity-90 transition cursor-pointer"
        >
          <MdFileDownload size={18} />
          Export Data
        </button>
      </div>

      {/* ── STAT CARDS ── */}
      <div className="grid grid-cols-2 xl:grid-cols-4 gap-4">
        <StatCard
          icon={<MdPeople size={22} />}
          iconBg="bg-blue-50 text-blue-600"
          label="Total Users"
          value={stats?.totalUsers ?? 0}
          sub={`+${stats?.todayUsers ?? 0} today`}
        />
        <StatCard
          icon={<MdReport size={22} />}
          iconBg="bg-purple-50 text-purple-600"
          label="Total Issues"
          value={stats?.totalIssues ?? 0}
          sub={`+${stats?.todayIssues ?? 0} today`}
        />
        <StatCard
          icon={<MdCheckCircle size={22} />}
          iconBg="bg-green-50 text-green-600"
          label="Resolved"
          value={stats?.issueStatus?.Resolved ?? 0}
          sub="issues resolved"
        />
        <StatCard
          icon={<FaClock size={18} />}
          iconBg="bg-red-50 text-red-500"
          label="Overdue"
          value={stats?.overdueIssues ?? 0}
          sub="need attention"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* ── ISSUE STATUS BREAKDOWN ── */}
        <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-5">
          <h2 className="text-base font-semibold text-textDark mb-4">
            Issue Status Breakdown
          </h2>
          <div className="space-y-3">
            {Object.entries(stats?.issueStatus || {}).map(([status, count]) => {
              const c = count as number;
              const pct = Math.round((c / totalStatusCount) * 100);
              const statusColors: Record<string, string> = {
                Submitted: "bg-blue-500",
                Assigned: "bg-purple-500",
                "In Progress": "bg-amber-500",
                Resolved: "bg-green-500",
                Closed: "bg-gray-400",
              };
              return (
                <div key={status}>
                  <div className="flex justify-between text-sm mb-1">
                    <span className="text-textDark">{status}</span>
                    <span className="font-medium text-textDark">
                      {c}
                      <span className="text-textMuted font-normal ml-1">
                        ({pct}%)
                      </span>
                    </span>
                  </div>
                  <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                    <div
                      className={`h-full rounded-full ${statusColors[status] || "bg-gray-400"} transition-all`}
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* ── RECENT NOTIFICATIONS ── */}
        <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-5">
          <h2 className="text-base font-semibold text-textDark mb-4">
            Recent Notifications
          </h2>
          <div className="space-y-3">
            {stats?.recentNotifications?.length === 0 && (
              <p className="text-sm text-textMuted text-center py-4">
                No notifications yet
              </p>
            )}
            {stats?.recentNotifications?.map(
              (n: {
                _id: string;
                title: string;
                message: string;
                createdAt: string;
              }) => (
                <div
                  key={n._id}
                  className="flex items-start gap-3 py-2 border-b border-gray-50 last:border-0"
                >
                  <div className="w-2 h-2 mt-1.5 rounded-full bg-navyMid flex-shrink-0" />
                  <div>
                    <p className="text-sm font-medium text-textDark">
                      {n.title}
                    </p>
                    <p className="text-xs text-textMuted">{n.message}</p>
                    <p className="text-xs text-gray-300 mt-0.5">
                      {new Date(n.createdAt).toLocaleDateString("en-US", {
                        month: "short",
                        day: "numeric",
                        hour: "2-digit",
                        minute: "2-digit",
                      })}
                    </p>
                  </div>
                </div>
              ),
            )}
          </div>
        </div>
      </div>

      {/* Export Modal */}
      {showExport && <ExportModal onClose={() => setShowExport(false)} />}
    </div>
  );
}

// ── Stat Card ──────────────────────────────────────────────────────────────
function StatCard({
  icon,
  iconBg,
  label,
  value,
  sub,
}: {
  icon: React.ReactNode;
  iconBg: string;
  label: string;
  value: number;
  sub: string;
}) {
  return (
    <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-4">
      <div
        className={`w-10 h-10 rounded-lg flex items-center justify-center mb-3 ${iconBg}`}
      >
        {icon}
      </div>
      <p className="text-2xl font-bold text-textDark">{value}</p>
      <p className="text-sm text-textMuted">{label}</p>
      <p className="text-xs text-green-500 mt-1">{sub}</p>
    </div>
  );
}
