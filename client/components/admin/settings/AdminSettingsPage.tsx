"use client";

import { useState } from "react";

import {
  MdNotifications,
  MdSecurity,
  MdSettings,
  MdWarning,
} from "react-icons/md";

import AdminNotificationSettings from "./AdminNotificationSettings";
import AdminSecuritySettings from "./AdminSecuritySettings";
import AdminSystemSettings from "./AdminSystemSettings";
import AdminDangerZone from "./AdminDangerZone";

type TabType = "notifications" | "security" | "system" | "danger";

export default function AdminSettingsPage() {
  const [activeTab, setActiveTab] = useState<TabType>("notifications");

  const tabs = [
    {
      key: "notifications",
      label: "Notifications",
      icon: <MdNotifications size={20} />,
    },
    {
      key: "security",
      label: "Security",
      icon: <MdSecurity size={20} />,
    },
    {
      key: "system",
      label: "System",
      icon: <MdSettings size={20} />,
    },
    {
      key: "danger",
      label: "Danger Zone",
      icon: <MdWarning size={20} />,
    },
  ];

  return (
    <div className="w-full p-4 sm:p-5 lg:p-6 space-y-6">
      {/* HEADER */}

      <div>
        <h1 className="text-2xl sm:text-3xl font-bold text-textDark">
          Admin Settings
        </h1>

        <p className="mt-1 text-sm sm:text-base text-textMuted">
          Manage platform configuration and security settings
        </p>
      </div>

      {/* TABS */}

      <div className="flex flex-wrap gap-3">
        {tabs.map((tab) => {
          const active = activeTab === tab.key;

          return (
            <button
              key={tab.key}
              type="button"
              onClick={() => setActiveTab(tab.key as TabType)}
              className={`
                flex items-center gap-2
                px-4 py-2.5
                rounded-xl
                text-sm sm:text-[15px]
                font-medium
                transition-all
                border

                ${
                  active
                    ? "bg-navyDark text-white border-navyDark"
                    : "bg-white text-textDark border-gray-200 hover:border-navyMid"
                }
              `}
            >
              {tab.icon}

              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* CONTENT */}

      <div className="bg-white border border-gray-200 rounded-2xl p-4 sm:p-6 shadow-sm">
        {activeTab === "notifications" && <AdminNotificationSettings />}

        {activeTab === "security" && <AdminSecuritySettings />}

        {activeTab === "system" && <AdminSystemSettings />}

        {activeTab === "danger" && <AdminDangerZone />}
      </div>
    </div>
  );
}
