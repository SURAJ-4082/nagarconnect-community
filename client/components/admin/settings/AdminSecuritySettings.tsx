"use client";

import { useState } from "react";

import {
  MdLock,
  MdDevices,
  MdVisibility,
  MdVisibilityOff,
  MdSecurity,
} from "react-icons/md";

export default function AdminSecuritySettings() {
  const [showPassword, setShowPassword] = useState(false);

  const [currentPassword, setCurrentPassword] = useState("");

  const [newPassword, setNewPassword] = useState("");

  const [confirmPassword, setConfirmPassword] = useState("");

  const handlePasswordUpdate = () => {
    if (!currentPassword || !newPassword || !confirmPassword) {
      alert("Please fill all fields");
      return;
    }

    if (newPassword !== confirmPassword) {
      alert("Passwords do not match");
      return;
    }

    alert("Password update feature connected later");
  };

  const handleLogoutDevices = () => {
    alert("Logout all devices feature connected later");
  };

  return (
    <div className="space-y-8">
      {/* TITLE */}

      <div>
        <h2 className="text-xl font-semibold text-textDark">
          Security Settings
        </h2>

        <p className="mt-1 text-sm text-textMuted">
          Manage admin account protection and session security
        </p>
      </div>

      {/* CHANGE PASSWORD */}

      <div className="border border-gray-200 rounded-2xl p-5">
        <div className="flex items-center gap-3 mb-5">
          <div className="w-11 h-11 rounded-xl bg-blue-50 flex items-center justify-center">
            <MdLock size={22} className="text-navyDark" />
          </div>

          <div>
            <h3 className="font-semibold text-textDark">Change Password</h3>

            <p className="text-sm text-textMuted">
              Update your admin account password
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* CURRENT PASSWORD */}

          <div className="md:col-span-2">
            <label className="block text-sm font-medium text-textDark mb-2">
              Current Password
            </label>

            <div className="relative">
              <input
                type={showPassword ? "text" : "password"}
                value={currentPassword}
                onChange={(e) => setCurrentPassword(e.target.value)}
                placeholder="Enter current password"
                className="
                  w-full
                  border border-gray-300
                  rounded-xl
                  px-4 py-3
                  pr-12
                  outline-none
                  focus:border-navyDark
                "
              />

              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="
                  absolute
                  right-3
                  top-1/2
                  -translate-y-1/2
                  text-gray-500
                "
              >
                {showPassword ? (
                  <MdVisibilityOff size={22} />
                ) : (
                  <MdVisibility size={22} />
                )}
              </button>
            </div>
          </div>

          {/* NEW PASSWORD */}

          <div>
            <label className="block text-sm font-medium text-textDark mb-2">
              New Password
            </label>

            <input
              type="password"
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              placeholder="Enter new password"
              className="
                w-full
                border border-gray-300
                rounded-xl
                px-4 py-3
                outline-none
                focus:border-navyDark
              "
            />
          </div>

          {/* CONFIRM PASSWORD */}

          <div>
            <label className="block text-sm font-medium text-textDark mb-2">
              Confirm Password
            </label>

            <input
              type="password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              placeholder="Confirm new password"
              className="
                w-full
                border border-gray-300
                rounded-xl
                px-4 py-3
                outline-none
                focus:border-navyDark
              "
            />
          </div>
        </div>

        <button
          onClick={handlePasswordUpdate}
          className="
            mt-5
            bg-navyDark
            text-white
            px-5 py-3
            rounded-xl
            text-sm font-medium
            hover:opacity-90
            transition
          "
        >
          Update Password
        </button>
      </div>

      {/* LOGIN SESSIONS */}

      <div className="border border-gray-200 rounded-2xl p-5">
        <div className="flex items-center gap-3 mb-5">
          <div className="w-11 h-11 rounded-xl bg-red-50 flex items-center justify-center">
            <MdDevices size={22} className="text-red-600" />
          </div>

          <div>
            <h3 className="font-semibold text-textDark">Active Sessions</h3>

            <p className="text-sm text-textMuted">
              Logout admin account from all devices
            </p>
          </div>
        </div>

        <button
          onClick={handleLogoutDevices}
          className="
            bg-red-600
            text-white
            px-5 py-3
            rounded-xl
            text-sm font-medium
            hover:bg-red-700
            transition
          "
        >
          Logout From All Devices
        </button>
      </div>

      {/* SECURITY STATUS */}

      <div className="border border-gray-200 rounded-2xl p-5">
        <div className="flex items-center gap-3 mb-5">
          <div className="w-11 h-11 rounded-xl bg-green-50 flex items-center justify-center">
            <MdSecurity size={22} className="text-green-600" />
          </div>

          <div>
            <h3 className="font-semibold text-textDark">Security Status</h3>

            <p className="text-sm text-textMuted">
              Current platform protection overview
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="border border-gray-200 rounded-xl p-4">
            <p className="text-sm text-textMuted">Password Strength</p>

            <h4 className="mt-2 font-semibold text-green-600">Strong</h4>
          </div>

          <div className="border border-gray-200 rounded-xl p-4">
            <p className="text-sm text-textMuted">Two Factor Auth</p>

            <h4 className="mt-2 font-semibold text-amber-600">Disabled</h4>
          </div>

          <div className="border border-gray-200 rounded-xl p-4">
            <p className="text-sm text-textMuted">Last Login</p>

            <h4 className="mt-2 font-semibold text-textDark">Today</h4>
          </div>
        </div>
      </div>
    </div>
  );
}
