"use client";

import { useState } from "react";

import toast from "react-hot-toast";

import {
  MdNotifications,
  MdCampaign,
  MdComment,
  MdEmail,
  MdPhoneIphone,
} from "react-icons/md";

export default function AdminNotificationSettings() {
  const [settings, setSettings] = useState({
    newIssues: true,

    emergencyAlerts: true,

    commentAlerts: true,

    emailNotifications: true,

    pushNotifications: false,
  });

  const toggleSetting = (key: keyof typeof settings) => {
    setSettings((prev) => ({
      ...prev,
      [key]: !prev[key],
    }));
  };

  const handleSave = () => {
    toast.success("Notification settings updated successfully");
  };

  return (
    <div className="space-y-6">
      {/* HEADER */}

      <div>
        <h2
          className="
            text-2xl
            font-bold

            text-textDark
          "
        >
          Notification Settings
        </h2>

        <p
          className="
            mt-1

            text-sm
            text-textMuted
          "
        >
          Manage how admins receive alerts and updates
        </p>
      </div>

      {/* SETTINGS */}

      <div className="space-y-4">
        <NotificationCard
          icon={<MdNotifications size={22} className="text-blue-600" />}
          title="New Issue Alerts"
          description="Receive alerts whenever a new issue is reported"
          enabled={settings.newIssues}
          onToggle={() => toggleSetting("newIssues")}
        />

        <NotificationCard
          icon={<MdCampaign size={22} className="text-red-500" />}
          title="Emergency Alerts"
          description="Receive high priority emergency issue alerts"
          enabled={settings.emergencyAlerts}
          onToggle={() => toggleSetting("emergencyAlerts")}
        />

        <NotificationCard
          icon={<MdComment size={22} className="text-green-600" />}
          title="Comment Alerts"
          description="Get notified when users comment on reports"
          enabled={settings.commentAlerts}
          onToggle={() => toggleSetting("commentAlerts")}
        />

        <NotificationCard
          icon={<MdEmail size={22} className="text-amber-500" />}
          title="Email Notifications"
          description="Receive notifications directly in your email"
          enabled={settings.emailNotifications}
          onToggle={() => toggleSetting("emailNotifications")}
        />

        <NotificationCard
          icon={<MdPhoneIphone size={22} className="text-purple-600" />}
          title="Push Notifications"
          description="Enable browser and mobile push notifications"
          enabled={settings.pushNotifications}
          onToggle={() => toggleSetting("pushNotifications")}
        />
      </div>

      {/* SAVE BUTTON */}

      <div className="flex justify-end">
        <button
          type="button"
          onClick={handleSave}
          className="
            bg-navyDark
            hover:bg-navyMid

            text-white

            px-5
            py-2.5

            rounded-xl

            text-sm
            font-medium

            transition-all
          "
        >
          Save Changes
        </button>
      </div>
    </div>
  );
}

function NotificationCard({
  icon,
  title,
  description,
  enabled,
  onToggle,
}: {
  icon: React.ReactNode;

  title: string;

  description: string;

  enabled: boolean;

  onToggle: () => void;
}) {
  return (
    <div
      className="
        flex
        flex-col
        sm:flex-row

        sm:items-center
        sm:justify-between

        gap-4

        border
        border-gray-200

        rounded-2xl

        p-4
        sm:p-5

        bg-gray-50
      "
    >
      {/* LEFT */}

      <div className="flex items-start gap-4">
        <div
          className="
            w-11
            h-11

            rounded-xl

            bg-white

            flex
            items-center
            justify-center

            shadow-sm

            flex-shrink-0
          "
        >
          {icon}
        </div>

        <div>
          <h3
            className="
              text-[15px]
              sm:text-base

              font-semibold

              text-textDark
            "
          >
            {title}
          </h3>

          <p
            className="
              mt-1

              text-sm

              text-textMuted
            "
          >
            {description}
          </p>
        </div>
      </div>

      {/* TOGGLE */}

      <button
        type="button"
        onClick={onToggle}
        className={`
          relative

          w-14
          h-7

          rounded-full

          transition-all

          ${enabled ? "bg-navyDark" : "bg-gray-300"}
        `}
      >
        <span
          className={`
            absolute
            top-1

            w-5
            h-5

            rounded-full

            bg-white

            transition-all

            ${enabled ? "translate-x-8" : "translate-x-1"}
          `}
        />
      </button>
    </div>
  );
}
