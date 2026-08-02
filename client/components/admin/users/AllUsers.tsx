"use client";

import { useState } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import {
  useGetAllUsersQuery,
  useDeleteUserByAdminMutation,
  useUpdateUserRoleMutation,
} from "@/redux/api/adminApi";
import { AlertTriangle } from "lucide-react";
import toast from "react-hot-toast";
import { MdSearch, MdPerson, MdAdminPanelSettings } from "react-icons/md";

export default function UserList() {
  const router = useRouter();
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [selectedUserId, setSelectedUserId] = useState<string | null>(null);

  const { data, isLoading } = useGetAllUsersQuery({ page, search });
  const [deleteUser] = useDeleteUserByAdminMutation();
  const [updateUserRole] = useUpdateUserRoleMutation();

  const openDeleteModal = (id: string) => {
    setSelectedUserId(id);
    setShowDeleteModal(true);
  };

  const confirmDelete = async () => {
    if (!selectedUserId) return;
    try {
      await deleteUser(selectedUserId).unwrap();
      toast.success("User deleted successfully");
    } catch {
      toast.error("Failed to delete user");
    }
    setShowDeleteModal(false);
    setSelectedUserId(null);
  };

  const handleRoleChange = async (id: string, role: string) => {
    try {
      await updateUserRole({ id, role }).unwrap();
      toast.success("Role updated successfully");
    } catch {
      toast.error("Failed to update role");
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-textDark">Manage Users</h1>
        <p className="text-sm text-textMuted mt-0.5">
          View, manage roles and remove users
        </p>
      </div>

      {/* Search */}
      <div className="relative max-w-md">
        <MdSearch
          size={18}
          className="absolute left-3 top-1/2 -translate-y-1/2 text-textMuted"
        />
        <input
          type="text"
          placeholder="Search by name, email or username..."
          value={search}
          onChange={(e) => {
            setSearch(e.target.value);
            setPage(1);
          }}
          className="w-full pl-9 pr-4 py-2.5 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-navyMid"
        />
      </div>

      {/* Table */}
      {isLoading ? (
        <div className="text-center py-16 text-textMuted">Loading users...</div>
      ) : (
        <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
          <table className="w-full text-sm">
            <thead className="bg-gray-50 border-b border-gray-100">
              <tr>
                <th className="text-left px-5 py-3 text-textMuted font-medium">
                  User
                </th>
                <th className="text-left px-5 py-3 text-textMuted font-medium">
                  Contact
                </th>
                <th className="text-left px-5 py-3 text-textMuted font-medium">
                  Status
                </th>
                <th className="text-left px-5 py-3 text-textMuted font-medium">
                  Role
                </th>
                <th className="text-left px-5 py-3 text-textMuted font-medium">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {data?.users?.length === 0 && (
                <tr>
                  <td colSpan={5} className="text-center py-12 text-textMuted">
                    No users found
                  </td>
                </tr>
              )}
              {data?.users?.map((user: any) => (
                <tr key={user._id} className="hover:bg-gray-50/50 transition">
                  {/* User */}
                  <td className="px-5 py-4">
                    <div className="flex items-center gap-3">
                      <div className="relative w-9 h-9 flex-shrink-0">
                        {user.avatar ? (
                          <Image
                            src={user.avatar}
                            alt={user.fullName}
                            fill
                            className="rounded-full object-cover"
                          />
                        ) : (
                          <div className="w-9 h-9 rounded-full bg-navyMid/10 flex items-center justify-center">
                            <MdPerson size={18} className="text-navyMid" />
                          </div>
                        )}
                      </div>
                      <div>
                        <p
                          className="font-medium text-textDark cursor-pointer hover:text-navyMid transition"
                          onClick={() =>
                            router.push(`/admin/users/${user._id}`)
                          }
                        >
                          {user.fullName}
                        </p>
                        <p className="text-xs text-textMuted">
                          @{user.userName || "—"}
                        </p>
                      </div>
                    </div>
                  </td>

                  {/* Contact */}
                  <td className="px-5 py-4">
                    <p className="text-textDark">{user.email}</p>
                    <p className="text-xs text-textMuted">
                      {user.phoneNumber || "—"}
                    </p>
                  </td>

                  {/* Status */}
                  <td className="px-5 py-4">
                    <span
                      className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium ${
                        user.isVerified
                          ? "bg-green-50 text-green-600"
                          : "bg-amber-50 text-amber-600"
                      }`}
                    >
                      {user.isVerified ? "Verified" : "Unverified"}
                    </span>
                  </td>

                  {/* Role */}
                  <td className="px-5 py-4">
                    <div className="flex items-center gap-2">
                      {user.role === "admin" ? (
                        <MdAdminPanelSettings
                          size={16}
                          className="text-purple-500"
                        />
                      ) : (
                        <MdPerson size={16} className="text-blue-500" />
                      )}
                      <select
                        value={user.role}
                        onChange={(e) =>
                          handleRoleChange(user._id, e.target.value)
                        }
                        className="text-sm border border-gray-200 rounded-lg px-2 py-1 focus:outline-none focus:ring-1 focus:ring-navyMid cursor-pointer"
                      >
                        <option value="user">User</option>
                        <option value="admin">Admin</option>
                      </select>
                    </div>
                  </td>

                  {/* Actions */}
                  <td className="px-5 py-4">
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => router.push(`/admin/users/${user._id}`)}
                        className="px-3 py-1.5 text-xs border border-gray-200 rounded-lg hover:bg-gray-50 text-textDark transition cursor-pointer"
                      >
                        View
                      </button>
                      <button
                        onClick={() => openDeleteModal(user._id)}
                        className="px-3 py-1.5 text-xs bg-red-50 text-red-600 rounded-lg hover:bg-red-100 transition cursor-pointer"
                      >
                        Delete
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Pagination */}
      {data?.totalPages > 1 && (
        <div className="flex items-center gap-2">
          <button
            onClick={() => setPage((p) => Math.max(1, p - 1))}
            disabled={page === 1}
            className="px-3 py-1.5 text-sm border border-gray-200 rounded-lg disabled:opacity-40 hover:bg-gray-50 transition cursor-pointer"
          >
            Previous
          </button>

          {[...Array(data.totalPages)].map((_, i) => (
            <button
              key={i}
              onClick={() => setPage(i + 1)}
              className={`px-3 py-1.5 text-sm border rounded-lg transition cursor-pointer ${
                page === i + 1
                  ? "bg-navyDark text-white border-navyDark"
                  : "border-gray-200 hover:bg-gray-50"
              }`}
            >
              {i + 1}
            </button>
          ))}

          <button
            onClick={() => setPage((p) => Math.min(data.totalPages, p + 1))}
            disabled={page === data.totalPages}
            className="px-3 py-1.5 text-sm border border-gray-200 rounded-lg disabled:opacity-40 hover:bg-gray-50 transition cursor-pointer"
          >
            Next
          </button>
        </div>
      )}

      {/* Delete Modal */}
      {showDeleteModal && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
          <div className="bg-white p-8 rounded-2xl w-full max-w-md shadow-xl">
            <div className="flex items-center gap-3 mb-4 text-red-600">
              <AlertTriangle size={22} />
              <h3 className="font-bold text-lg">Delete User</h3>
            </div>
            <p className="text-gray-600 text-sm mb-6">
              Are you sure you want to delete this user? This action cannot be
              undone and all their data will be permanently removed.
            </p>
            <div className="flex justify-end gap-3">
              <button
                onClick={() => setShowDeleteModal(false)}
                className="px-5 py-2 border border-gray-200 rounded-lg text-sm cursor-pointer hover:bg-gray-50"
              >
                Cancel
              </button>
              <button
                onClick={confirmDelete}
                className="px-5 py-2 bg-red-600 text-white rounded-lg text-sm cursor-pointer hover:bg-red-700"
              >
                Confirm Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
