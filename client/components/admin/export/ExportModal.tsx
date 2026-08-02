"use client";

import { useState } from "react";
import { MdClose, MdDownload, MdPeople, MdReport, MdBarChart } from "react-icons/md";
import { FaFileCsv, FaFileExcel, FaFilePdf } from "react-icons/fa";
import toast from "react-hot-toast";
import * as XLSX from "xlsx";
import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";
import {
  useLazyExportUsersQuery,
  useLazyExportIssuesQuery,
  useGetAdminStatsQuery,
} from "@/redux/api/adminApi";

interface Props {
  onClose: () => void;
}

type DataType = "users" | "issues" | "summary";
type FormatType = "csv" | "excel" | "pdf";

const dataOptions: { value: DataType; label: string; icon: React.ReactNode; desc: string }[] = [
  {
    value: "users",
    label: "Users",
    icon: <MdPeople size={20} />,
    desc: "All registered users with their details",
  },
  {
    value: "issues",
    label: "Issues",
    icon: <MdReport size={20} />,
    desc: "All submitted issues with status and priority",
  },
  {
    value: "summary",
    label: "Summary",
    icon: <MdBarChart size={20} />,
    desc: "Dashboard statistics and overview",
  },
];

const formatOptions: { value: FormatType; label: string; icon: React.ReactNode; color: string }[] = [
  {
    value: "csv",
    label: "CSV",
    icon: <FaFileCsv size={22} />,
    color: "text-green-600 bg-green-50 border-green-200",
  },
  {
    value: "excel",
    label: "Excel",
    icon: <FaFileExcel size={22} />,
    color: "text-emerald-600 bg-emerald-50 border-emerald-200",
  },
  {
    value: "pdf",
    label: "PDF",
    icon: <FaFilePdf size={22} />,
    color: "text-red-500 bg-red-50 border-red-200",
  },
];

export default function ExportModal({ onClose }: Props) {
  const [selectedData, setSelectedData] = useState<DataType | null>(null);
  const [selectedFormat, setSelectedFormat] = useState<FormatType | null>(null);
  const [exporting, setExporting] = useState(false);

  const [fetchUsers] = useLazyExportUsersQuery();
  const [fetchIssues] = useLazyExportIssuesQuery();
  const { data: statsData } = useGetAdminStatsQuery(undefined);

  const canExport = selectedData && selectedFormat;

  // ── CSV helper ──
  const downloadCSV = (rows: string[][], filename: string) => {
    const content = rows.map((r) => r.map((c) => `"${c ?? ""}"`).join(",")).join("\n");
    const blob = new Blob([content], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    a.click();
    URL.revokeObjectURL(url);
  };

  // ── Excel helper ──
  const downloadExcel = (rows: string[][], filename: string) => {
    const ws = XLSX.utils.aoa_to_sheet(rows);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, "Data");
    XLSX.writeFile(wb, filename);
  };

  // ── PDF helper ──
  const downloadPDF = (
    headers: string[],
    rows: string[][],
    title: string,
    filename: string,
  ) => {
    const doc = new jsPDF();
    doc.setFontSize(14);
    doc.text(title, 14, 16);
    doc.setFontSize(9);
    doc.setTextColor(120);
    doc.text(`Exported on ${new Date().toLocaleDateString()}`, 14, 23);
    autoTable(doc, {
      head: [headers],
      body: rows,
      startY: 28,
      styles: { fontSize: 8 },
      headStyles: { fillColor: [30, 41, 59] },
    });
    doc.save(filename);
  };

  // ── Build user rows ──
  const buildUserRows = (users: any[]) => {
    const headers = ["Full Name", "Username", "Email", "Phone", "Address", "Role", "Verified", "Joined"];
    const rows = users.map((u) => [
      u.fullName || "",
      u.userName || "—",
      u.email || "",
      u.phoneNumber || "—",
      u.address || "—",
      u.role || "",
      u.isVerified ? "Yes" : "No",
      new Date(u.createdAt).toLocaleDateString(),
    ]);
    return { headers, rows };
  };

  // ── Build issue rows ──
  const buildIssueRows = (issues: any[]) => {
    const headers = ["Title", "Category", "Status", "Priority", "Department", "Citizen", "Overdue", "Created"];
    const rows = issues.map((i) => [
      i.title || "",
      i.category || "",
      i.status || "",
      i.priorityLevel || "",
      i.department || "",
      i.citizen?.fullName || "—",
      i.isOverdue ? "Yes" : "No",
      new Date(i.createdAt).toLocaleDateString(),
    ]);
    return { headers, rows };
  };

  // ── Build summary rows ──
  const buildSummaryRows = () => {
    const headers = ["Metric", "Value"];
    const rows = [
      ["Total Users", String(statsData?.totalUsers ?? 0)],
      ["Total Issues", String(statsData?.totalIssues ?? 0)],
      ["Today Users", String(statsData?.todayUsers ?? 0)],
      ["Today Issues", String(statsData?.todayIssues ?? 0)],
      ["Overdue Issues", String(statsData?.overdueIssues ?? 0)],
      ["Submitted", String(statsData?.issueStatus?.Submitted ?? 0)],
      ["Assigned", String(statsData?.issueStatus?.Assigned ?? 0)],
      ["In Progress", String(statsData?.issueStatus?.["In Progress"] ?? 0)],
      ["Resolved", String(statsData?.issueStatus?.Resolved ?? 0)],
      ["Closed", String(statsData?.issueStatus?.Closed ?? 0)],
    ];
    return { headers, rows };
  };

  const handleExport = async () => {
    if (!canExport) return;
    setExporting(true);

    try {
      const date = new Date().toISOString().split("T")[0];

      if (selectedData === "users") {
        const res = await fetchUsers(undefined).unwrap();
        const { headers, rows } = buildUserRows(res.users);
        const allRows = [headers, ...rows];
        const filename = `users_${date}`;

        if (selectedFormat === "csv") downloadCSV(allRows, `${filename}.csv`);
        else if (selectedFormat === "excel") downloadExcel(allRows, `${filename}.xlsx`);
        else downloadPDF(headers, rows, "Users Report", `${filename}.pdf`);

      } else if (selectedData === "issues") {
        const res = await fetchIssues(undefined).unwrap();
        const { headers, rows } = buildIssueRows(res.issues);
        const allRows = [headers, ...rows];
        const filename = `issues_${date}`;

        if (selectedFormat === "csv") downloadCSV(allRows, `${filename}.csv`);
        else if (selectedFormat === "excel") downloadExcel(allRows, `${filename}.xlsx`);
        else downloadPDF(headers, rows, "Issues Report", `${filename}.pdf`);

      } else if (selectedData === "summary") {
        const { headers, rows } = buildSummaryRows();
        const allRows = [headers, ...rows];
        const filename = `summary_${date}`;

        if (selectedFormat === "csv") downloadCSV(allRows, `${filename}.csv`);
        else if (selectedFormat === "excel") downloadExcel(allRows, `${filename}.xlsx`);
        else downloadPDF(headers, rows, "Dashboard Summary Report", `${filename}.pdf`);
      }

      toast.success(`Exported successfully as ${selectedFormat.toUpperCase()}`);
      onClose();
    } catch {
      toast.error("Export failed. Please try again.");
    } finally {
      setExporting(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-lg">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100">
          <div>
            <h2 className="text-base font-bold text-textDark">Export Data</h2>
            <p className="text-xs text-textMuted mt-0.5">
              Choose what to export and the format
            </p>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full hover:bg-gray-100 flex items-center justify-center transition cursor-pointer"
          >
            <MdClose size={18} className="text-textMuted" />
          </button>
        </div>

        <div className="px-6 py-5 space-y-5">
          {/* Step 1 — Data type */}
          <div>
            <p className="text-sm font-medium text-textDark mb-3">
              1. Select data to export
            </p>
            <div className="grid grid-cols-3 gap-3">
              {dataOptions.map((opt) => (
                <button
                  key={opt.value}
                  onClick={() => setSelectedData(opt.value)}
                  className={`flex flex-col items-center gap-2 p-3 rounded-xl border text-center transition cursor-pointer ${
                    selectedData === opt.value
                      ? "border-navyMid bg-navyDark/5 text-navyDark"
                      : "border-gray-200 hover:border-gray-300 text-textMuted hover:text-textDark"
                  }`}
                >
                  <span
                    className={
                      selectedData === opt.value
                        ? "text-navyMid"
                        : "text-gray-400"
                    }
                  >
                    {opt.icon}
                  </span>
                  <span className="text-xs font-medium">{opt.label}</span>
                  <span className="text-xs text-textMuted leading-tight">
                    {opt.desc}
                  </span>
                </button>
              ))}
            </div>
          </div>

          {/* Step 2 — Format */}
          <div>
            <p className="text-sm font-medium text-textDark mb-3">
              2. Select export format
            </p>
            <div className="grid grid-cols-3 gap-3">
              {formatOptions.map((opt) => (
                <button
                  key={opt.value}
                  onClick={() => setSelectedFormat(opt.value)}
                  className={`flex flex-col items-center gap-2 p-3 rounded-xl border transition cursor-pointer ${
                    selectedFormat === opt.value
                      ? opt.color
                      : "border-gray-200 hover:border-gray-300 text-textMuted"
                  }`}
                >
                  {opt.icon}
                  <span className="text-xs font-medium">{opt.label}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Summary of selection */}
          {canExport && (
            <div className="bg-gray-50 rounded-xl px-4 py-3 text-sm text-textMuted">
              Will export{" "}
              <span className="font-medium text-textDark capitalize">
                {selectedData}
              </span>{" "}
              data as{" "}
              <span className="font-medium text-textDark uppercase">
                {selectedFormat}
              </span>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="px-6 py-4 border-t border-gray-100 flex justify-end gap-3">
          <button
            onClick={onClose}
            className="px-4 py-2 text-sm border border-gray-200 rounded-lg hover:bg-gray-50 transition cursor-pointer"
          >
            Cancel
          </button>
          <button
            onClick={handleExport}
            disabled={!canExport || exporting}
            className="px-5 py-2 text-sm bg-navyDark text-white rounded-lg hover:opacity-90 disabled:opacity-40 flex items-center gap-2 transition cursor-pointer"
          >
            <MdDownload size={16} />
            {exporting ? "Exporting..." : "Export"}
          </button>
        </div>
      </div>
    </div>
  );
}