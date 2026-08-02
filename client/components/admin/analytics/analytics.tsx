"use client";

import { useGetAdminStatsQuery } from "@/redux/api/adminApi";
import IssueAnalytics from "./IssueAnalytics";
import UserAnalytics from "./UserAnalytics";
import { MdTrendingUp } from "react-icons/md";

export default function AnalyticsPage() {
  const { data, isLoading } = useGetAdminStatsQuery(undefined);

  if (isLoading)
    return (
      <div className="flex items-center justify-center h-64 text-textMuted">
        Loading analytics...
      </div>
    );

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <div className="flex items-center gap-2">
          <MdTrendingUp className="text-navyMid" size={24} />
          <h1 className="text-2xl font-bold text-textDark">Analytics</h1>
        </div>
        <p className="text-sm text-textMuted mt-0.5">
          Visual overview of issues and user registrations
        </p>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <IssueAnalytics
          title="Issues by Status"
          dataObject={data?.issueStatus || {}}
          type="bar"
        />

        <IssueAnalytics
          title="Issues by Priority"
          dataObject={data?.priorityStats || {}}
          type="doughnut"
        />

        <IssueAnalytics
          title="Issues by Category"
          dataObject={data?.categoryStats || {}}
          type="horizontalBar"
        />

        <UserAnalytics monthlyUsers={data?.monthlyUsers || []} />
      </div>
    </div>
  );
}

function SummaryCard({
  label,
  value,
  color,
  bg,
}: {
  label: string;
  value: number;
  color: string;
  bg: string;
}) {
  return (
    <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-4">
      <div className={`w-8 h-8 rounded-lg ${bg} mb-3`} />
      <p className={`text-2xl font-bold ${color}`}>{value}</p>
      <p className="text-sm text-textMuted">{label}</p>
    </div>
  );
}