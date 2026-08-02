"use client";

import { MdSearch, MdRefresh } from "react-icons/md";
import { Badge, statusColors } from "./issueHelpers";

interface Props {
  searchInput: string;
  setSearchInput: (v: string) => void;
  statusFilter: string;
  setStatusFilter: (v: string) => void;
  categoryFilter: string;
  setCategoryFilter: (v: string) => void;
  onSearch: () => void;
  onReset: () => void;
  search: string;
}

export default function IssueFilters({
  searchInput,
  setSearchInput,
  statusFilter,
  setStatusFilter,
  categoryFilter,
  setCategoryFilter,
  onSearch,
  onReset,
  search,
}: Props) {
  return (
    <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-4">
      <div className="flex flex-wrap gap-3 items-center">
        <div className="flex items-center border border-gray-200 rounded-lg overflow-hidden flex-1 min-w-[200px]">
          <input
            value={searchInput}
            onChange={(e) => setSearchInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && onSearch()}
            placeholder="Search by title..."
            className="px-3 py-2 text-sm flex-1 outline-none"
          />
          <button
            onClick={onSearch}
            className="px-3 py-2 bg-navyMid text-white hover:bg-navyDark transition"
          >
            <MdSearch size={18} />
          </button>
        </div>

        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="border border-gray-200 rounded-lg px-3 py-2 text-sm outline-none text-textDark"
        >
          <option value="">All Statuses</option>
          {["Submitted", "Assigned", "In Progress", "Resolved", "Closed"].map(
            (s) => (
              <option key={s}>{s}</option>
            ),
          )}
        </select>

        <select
          value={categoryFilter}
          onChange={(e) => setCategoryFilter(e.target.value)}
          className="border border-gray-200 rounded-lg px-3 py-2 text-sm outline-none text-textDark"
        >
          <option value="">All Categories</option>
          {["road", "water", "electricity", "garbage"].map((c) => (
            <option key={c} value={c}>
              {c.charAt(0).toUpperCase() + c.slice(1)}
            </option>
          ))}
        </select>

        <button
          onClick={onReset}
          className="flex items-center gap-1.5 text-sm text-textMuted hover:text-navyMid transition border border-gray-200 rounded-lg px-3 py-2"
        >
          <MdRefresh size={16} />
          Reset
        </button>
      </div>

      {(statusFilter || categoryFilter || search) && (
        <div className="flex gap-2 mt-3 flex-wrap">
          <span className="text-xs text-textMuted">Active filters:</span>
          {statusFilter && (
            <Badge
              label={statusFilter}
              colorClass={statusColors[statusFilter]}
            />
          )}
          {categoryFilter && (
            <Badge
              label={categoryFilter}
              colorClass="bg-gray-100 text-gray-600"
            />
          )}
          {search && (
            <Badge
              label={`"${search}"`}
              colorClass="bg-gray-100 text-gray-600"
            />
          )}
        </div>
      )}
    </div>
  );
}
