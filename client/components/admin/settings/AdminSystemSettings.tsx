"use client";

import { useState } from "react";

import {
  MdSave,
  MdStorage,
  MdLanguage,
  MdPublic,
  MdEmail,
  MdOutlineSettings,
} from "react-icons/md";

export default function AdminSystemSettings() {
  const [platformName, setPlatformName] = useState("Nagar Connect");

  const [supportEmail, setSupportEmail] = useState("support@nagarconnect.com");

  const [defaultLanguage, setDefaultLanguage] = useState("English");

  const [maintenanceMode, setMaintenanceMode] = useState(false);

  const [publicRegistration, setPublicRegistration] = useState(true);

  const handleSave = () => {
    alert("System settings saved successfully");
  };

  return (
    <div className="space-y-8">
      {/* HEADER */}

      <div>
        <h2 className="text-xl font-semibold text-textDark">System Settings</h2>

        <p className="mt-1 text-sm text-textMuted">
          Configure platform level settings and system preferences
        </p>
      </div>

      {/* GENERAL SETTINGS */}

      <div className="border border-gray-200 rounded-2xl p-5">
        <div className="flex items-center gap-3 mb-5">
          <div className="w-11 h-11 rounded-xl bg-blue-50 flex items-center justify-center">
            <MdOutlineSettings size={22} className="text-navyDark" />
          </div>

          <div>
            <h3 className="font-semibold text-textDark">General Settings</h3>

            <p className="text-sm text-textMuted">
              Manage basic platform configuration
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {/* PLATFORM NAME */}

          <div>
            <label className="block text-sm font-medium text-textDark mb-2">
              Platform Name
            </label>

            <div className="relative">
              <input
                type="text"
                value={platformName}
                onChange={(e) => setPlatformName(e.target.value)}
                className="
                  w-full
                  border border-gray-300
                  rounded-xl
                  px-4 py-3
                  outline-none
                  focus:border-navyDark
                "
              />

              <MdStorage
                size={20}
                className="
                  absolute
                  right-4
                  top-1/2
                  -translate-y-1/2
                  text-gray-400
                "
              />
            </div>
          </div>

          {/* SUPPORT EMAIL */}

          <div>
            <label className="block text-sm font-medium text-textDark mb-2">
              Support Email
            </label>

            <div className="relative">
              <input
                type="email"
                value={supportEmail}
                onChange={(e) => setSupportEmail(e.target.value)}
                className="
                  w-full
                  border border-gray-300
                  rounded-xl
                  px-4 py-3
                  outline-none
                  focus:border-navyDark
                "
              />

              <MdEmail
                size={20}
                className="
                  absolute
                  right-4
                  top-1/2
                  -translate-y-1/2
                  text-gray-400
                "
              />
            </div>
          </div>

          {/* DEFAULT LANGUAGE */}

          <div>
            <label className="block text-sm font-medium text-textDark mb-2">
              Default Language
            </label>

            <div className="relative">
              <select
                value={defaultLanguage}
                onChange={(e) => setDefaultLanguage(e.target.value)}
                className="
                  w-full
                  border border-gray-300
                  rounded-xl
                  px-4 py-3
                  outline-none
                  focus:border-navyDark
                  appearance-none
                  bg-white
                "
              >
                <option>English</option>

                <option>Nepali</option>
              </select>

              <MdLanguage
                size={20}
                className="
                  absolute
                  right-4
                  top-1/2
                  -translate-y-1/2
                  text-gray-400
                "
              />
            </div>
          </div>

          {/* PUBLIC ACCESS */}

          <div>
            <label className="block text-sm font-medium text-textDark mb-2">
              Public Registration
            </label>

            <div
              className="
                h-[50px]
                border border-gray-300
                rounded-xl
                px-4
                flex items-center justify-between
              "
            >
              <div className="flex items-center gap-2">
                <MdPublic size={20} className="text-gray-500" />

                <span className="text-sm text-textDark">
                  Allow new users to register
                </span>
              </div>

              <button
                type="button"
                onClick={() => setPublicRegistration(!publicRegistration)}
                className={`
                  relative
                  w-12
                  h-6
                  rounded-full
                  transition-all
                  ${publicRegistration ? "bg-green-500" : "bg-gray-300"}
                `}
              >
                <span
                  className={`
                    absolute
                    top-1
                    w-4
                    h-4
                    bg-white
                    rounded-full
                    transition-all
                    ${publicRegistration ? "right-1" : "left-1"}
                  `}
                />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* MAINTENANCE MODE */}

      <div className="border border-gray-200 rounded-2xl p-5">
        <div className="flex items-center justify-between flex-wrap gap-4">
          <div>
            <h3 className="font-semibold text-textDark">Maintenance Mode</h3>

            <p className="mt-1 text-sm text-textMuted">
              Temporarily disable public access to the platform
            </p>
          </div>

          <button
            type="button"
            onClick={() => setMaintenanceMode(!maintenanceMode)}
            className={`
              relative
              w-14
              h-7
              rounded-full
              transition-all
              ${maintenanceMode ? "bg-red-500" : "bg-gray-300"}
            `}
          >
            <span
              className={`
                absolute
                top-1
                w-5
                h-5
                bg-white
                rounded-full
                transition-all
                ${maintenanceMode ? "right-1" : "left-1"}
              `}
            />
          </button>
        </div>

        {maintenanceMode && (
          <div
            className="
              mt-4
              bg-red-50
              border border-red-200
              rounded-xl
              p-4
            "
          >
            <p className="text-sm text-red-700">
              Maintenance mode is enabled. Public users cannot access the
              platform.
            </p>
          </div>
        )}
      </div>

      {/* SAVE BUTTON */}

      <div className="flex justify-end">
        <button
          onClick={handleSave}
          className="
            flex items-center gap-2
            bg-navyDark
            text-white
            px-5 py-3
            rounded-xl
            text-sm font-medium
            hover:opacity-90
            transition
          "
        >
          <MdSave size={20} />
          Save Changes
        </button>
      </div>
    </div>
  );
}
