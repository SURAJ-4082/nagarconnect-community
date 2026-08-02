"use client";

import { useState } from "react";
import { useGetAllIssuesAdminQuery } from "@/redux/api/adminApi";
import IssueFilters from "./IssueFilters";
import IssueTable from "./IssueTable";
import IssuePagination from "./IssuePagination";
import ManageModal from "./ManageModal";
import AuditModal from "./AuditModal";
import AssignModal from "./AssignModal";

export default function AdminAllIssuesPage() {
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState("");
  const [searchInput, setSearchInput] = useState("");
  const [statusFilter, setStatusFilter] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("");

  const [selectedIssue, setSelectedIssue] = useState<any>(null);
  const [auditIssueId, setAuditIssueId] = useState<string | null>(null);
  const [showCreateModal, setShowCreateModal] = useState(false);

  const { data, isLoading, isFetching } = useGetAllIssuesAdminQuery({
    page,
    search,
    status: statusFilter,
    category: categoryFilter,
  });

  const issues = data?.issues || [];
  const totalPages = data?.totalPages || 1;
  const total = data?.total || 0;

  const handleSearch = () => {
    setSearch(searchInput);
    setPage(1);
  };
  const handleReset = () => {
    setSearch("");
    setSearchInput("");
    setStatusFilter("");
    setCategoryFilter("");
    setPage(1);
  };

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-textDark">All Issues</h1>
          <p className="text-sm text-textMuted mt-0.5">
            Manage, assign and resolve community reported issues
          </p>
        </div>
        <button
          onClick={() => setShowCreateModal(true)}
          className="bg-navyMid text-white text-sm px-4 py-2 rounded-lg hover:bg-navyDark transition"
        >
          + Create Issue
        </button>
      </div>

      <IssueFilters
        searchInput={searchInput}
        setSearchInput={setSearchInput}
        statusFilter={statusFilter}
        setStatusFilter={(v) => {
          setStatusFilter(v);
          setPage(1);
        }}
        categoryFilter={categoryFilter}
        setCategoryFilter={(v) => {
          setCategoryFilter(v);
          setPage(1);
        }}
        onSearch={handleSearch}
        onReset={handleReset}
        search={search}
      />

      <div className="flex items-center justify-between text-sm text-textMuted">
        <span>
          Showing <strong className="text-textDark">{issues.length}</strong> of{" "}
          <strong className="text-textDark">{total}</strong> issues
        </span>
        {isFetching && (
          <span className="text-xs text-navyMid">Refreshing...</span>
        )}
      </div>

      <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
        <IssueTable
          issues={issues}
          isLoading={isLoading}
          onManage={setSelectedIssue}
          onAudit={setAuditIssueId}
        />
      </div>

      <IssuePagination
        page={page}
        totalPages={totalPages}
        onPageChange={setPage}
      />

      {selectedIssue && (
        <ManageModal
          issue={selectedIssue}
          onClose={() => setSelectedIssue(null)}
        />
      )}

      {showCreateModal && (
        <AssignModal onClose={() => setShowCreateModal(false)} />
      )}

      {auditIssueId && (
        <AuditModal
          issueId={auditIssueId}
          onClose={() => setAuditIssueId(null)}
        />
      )}
    </div>
  );
}
