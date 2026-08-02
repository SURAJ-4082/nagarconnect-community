"use client";

import { useState, useRef, ChangeEvent, useEffect } from "react";

import { useDispatch } from "react-redux";

import {
  useUpdateUserInfoMutation,
  useUpdatePasswordMutation,
  useUpdateAvatarMutation,
  useGetMeQuery,
} from "@/redux/api/authApi";

import { setUser } from "@/redux/features/authSlice";

import toast from "react-hot-toast";

import {
  FaEnvelope,
  FaPhone,
  FaMapMarkerAlt,
  FaCalendarAlt,
  FaPencilAlt,
  FaCheck,
  FaTimes,
  FaCamera,
} from "react-icons/fa";

import { MdVerified } from "react-icons/md";
import { useLanguage } from "@/context/LanguageContext";
import { translateText } from "@/utils/translateText";
interface EditableRowProps {
  icon: React.ReactNode;

  value: string;

  field: string;

  editingField: string | null;

  editValue: string;

  onStartEdit: (field: string, value: string) => void;

  onEditChange: (v: string) => void;

  onSave: () => void;

  onCancel: () => void;

  hasChanged: boolean;

  isLoading: boolean;

  editable?: boolean;
}

function EditableRow({
  icon,
  value,
  field,
  editingField,
  editValue,
  onStartEdit,
  onEditChange,
  onSave,
  onCancel,
  hasChanged,
  isLoading,
  editable = true,
}: EditableRowProps) {
  const isEditing = editingField === field;

  return (
    <div className="flex items-center gap-3 text-textMuted dark:text-gray-300">
      <span className="text-navyMid w-4 flex-shrink-0">{icon}</span>

      {isEditing ? (
        <div className="flex items-center gap-1 flex-1">
          <input
            autoFocus
            value={editValue}
            onChange={(e) => onEditChange(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && onSave()}
            className="
              flex-1
              text-sm
              border-b
              border-navyMid
              outline-none
              bg-transparent
              py-0.5

              text-textDark
              dark:text-white
            "
          />

          <button
            onClick={onSave}
            disabled={!hasChanged || isLoading}
            className="text-green-500 disabled:opacity-30"
          >
            <FaCheck size={11} />
          </button>

          <button onClick={onCancel} className="text-red-400">
            <FaTimes size={11} />
          </button>
        </div>
      ) : (
        <div className="flex items-center gap-2 flex-1">
          <span className="text-sm">{value}</span>

          {editable && (
            <button
              onClick={() => onStartEdit(field, value)}
              className="
                text-gray-400
                hover:text-navyMid
                transition
                ml-auto
              "
            >
              <FaPencilAlt size={11} />
            </button>
          )}
        </div>
      )}
    </div>
  );
}

export default function ProfileCard({ user }: { user: any }) {
  const dispatch = useDispatch();

  const { refetch } = useGetMeQuery(undefined);

  const [updateUserInfo, { isLoading: updatingInfo }] =
    useUpdateUserInfoMutation();

  const [updatePassword, { isLoading: updatingPassword }] =
    useUpdatePasswordMutation();

  const [updateAvatar] = useUpdateAvatarMutation();

  const [editingField, setEditingField] = useState<string | null>(null);

  const [editValue, setEditValue] = useState("");

  const originalValue = useRef("");

  const [showPasswordForm, setShowPasswordForm] = useState(false);

  const [passwordForm, setPasswordForm] = useState({
    oldPassword: "",
    newPassword: "",
    confirmPassword: "",
  });

  const fileRef = useRef<HTMLInputElement>(null);

  const { language } = useLanguage();

  const [t, setT] = useState<any>({});

  const getInitials = (name: string) =>
    name
      ?.split(" ")
      .map((n) => n[0])
      .join("")
      .toUpperCase()
      .slice(0, 2) || "U";

  const formatDate = (dateStr: string) => {
    if (!dateStr) return "—";

    return new Date(dateStr).toLocaleDateString("en-US", {
      month: "long",
      year: "numeric",
    });
  };

  useEffect(() => {
    async function loadTranslations() {
      setT({
        addPhone: await translateText("Add phone number", language),

        addAddress: await translateText("Add address", language),

        joined: await translateText("Joined", language),

        citizen: await translateText("Citizen", language),

        changePassword: await translateText("Change Password", language),

        currentPassword: await translateText("Current password", language),

        newPassword: await translateText("New password", language),

        confirmPassword: await translateText("Confirm new password", language),

        save: await translateText("Save", language),

        cancel: await translateText("Cancel", language),

        saving: await translateText("Saving...", language),

        profileUpdated: await translateText("Profile updated", language),

        updateFailed: await translateText("Update failed", language),

        avatarUpdated: await translateText("Avatar updated", language),

        avatarFailed: await translateText("Avatar update failed", language),

        allFieldsRequired: await translateText("All fields required", language),

        passwordMismatch: await translateText(
          "Passwords do not match",
          language,
        ),

        passwordUpdated: await translateText("Password updated", language),

        passwordFailed: await translateText(
          "Failed to update password",
          language,
        ),

        userProfile: await translateText("User Profile", language),
      });
    }

    loadTranslations();
  }, [language]);

  const startEdit = (field: string, value: string) => {
    setEditingField(field);

    setEditValue(value || "");

    originalValue.current = value || "";
  };

  const cancelEdit = () => {
    setEditingField(null);

    setEditValue("");
  };

  const hasChanged = editValue.trim() !== originalValue.current.trim();

  const saveEdit = async () => {
    if (!hasChanged) return;

    try {
      const payload: any = {};

      if (editingField === "fullName") payload.fullName = editValue;

      if (editingField === "phoneNumber") payload.phoneNumber = editValue;

      if (editingField === "address") payload.address = editValue;

      const res: any = await updateUserInfo(payload).unwrap();

      dispatch(setUser(res.user));

      refetch();

      toast.success(t.profileUpdated);

      setEditingField(null);
    } catch (err: any) {
      toast.error(err?.data?.message || t.updateFailed);
    }
  };

  const handleAvatarChange = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];

    if (!file) return;

    const reader = new FileReader();

    reader.onloadend = async () => {
      try {
        const res: any = await updateAvatar({
          avatar: reader.result as string,
        }).unwrap();

        dispatch(setUser(res.user));

        refetch();

        toast.success(t.avatarUpdated);
      } catch (err: any) {
        toast.error(err?.data?.message || t.avatarFailed);
      }
    };

    reader.readAsDataURL(file);
  };

  const handlePasswordSubmit = async () => {
    if (!passwordForm.oldPassword || !passwordForm.newPassword) {
      toast.error(t.allFieldsRequired);

      return;
    }

    if (passwordForm.newPassword !== passwordForm.confirmPassword) {
      toast.error(t.passwordMismatch);

      return;
    }

    try {
      await updatePassword({
        oldPassword: passwordForm.oldPassword,
        newPassword: passwordForm.newPassword,
      }).unwrap();

      toast.success(t.passwordUpdated);

      setShowPasswordForm(false);

      setPasswordForm({
        oldPassword: "",
        newPassword: "",
        confirmPassword: "",
      });
    } catch (err: any) {
      toast.error(err?.data?.message || t.passwordFailed);
    }
  };

  const rowProps = {
    editingField,

    editValue,

    onEditChange: setEditValue,

    onSave: saveEdit,

    onCancel: cancelEdit,

    hasChanged,

    isLoading: updatingInfo,

    onStartEdit: startEdit,
  };

  return (
    <div
      className="
        bg-white
        dark:bg-[#1f2937]

        border
        border-gray-200
        dark:border-gray-700

        rounded-xl
        shadow-sm

        p-6

        flex
        flex-col
        items-center
        text-center

        transition-colors
      "
    >
      {/* AVATAR */}

      <div className="relative mb-4">
        {user.avatar ? (
          <img
            src={user.avatar}
            alt="avatar"
            className="
              w-24
              h-24
              rounded-full
              object-cover
            "
          />
        ) : (
          <div
            className="
              w-24
              h-24
              rounded-full

              bg-navyDark

              flex
              items-center
              justify-center

              text-white
              text-2xl
              font-bold
            "
          >
            {getInitials(user.fullName)}
          </div>
        )}

        <button
          onClick={() => fileRef.current?.click()}
          className="
            absolute
            bottom-0
            right-0

            w-7
            h-7

            bg-navyMid
            rounded-full

            flex
            items-center
            justify-center

            text-white

            hover:bg-navyDark

            transition
          "
        >
          <FaCamera size={12} />
        </button>

        <input
          type="file"
          accept="image/*"
          ref={fileRef}
          className="hidden"
          onChange={handleAvatarChange}
        />
      </div>

      {/* NAME */}

      <div className="flex items-center justify-center gap-2 mb-1">
        {editingField === "fullName" ? (
          <div className="flex items-center gap-1">
            <input
              autoFocus
              value={editValue}
              onChange={(e) => setEditValue(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && saveEdit()}
              className="
                border-b
                border-navyMid
                outline-none

                text-center
                text-lg
                font-semibold

                w-40

                bg-transparent

                text-textDark
                dark:text-white
              "
            />

            <button
              onClick={saveEdit}
              disabled={!hasChanged || updatingInfo}
              className="text-green-500 disabled:opacity-30"
            >
              <FaCheck size={13} />
            </button>

            <button onClick={cancelEdit} className="text-red-400">
              <FaTimes size={13} />
            </button>
          </div>
        ) : (
          <>
            <span
              className="
                text-lg
                font-semibold

                text-textDark
                dark:text-white

                flex
                items-center
                gap-1
              "
            >
              {user.fullName}

              {user.role === "admin" && (
                <MdVerified className="text-blue-500" size={16} />
              )}
            </span>

            <button
              onClick={() => startEdit("fullName", user.fullName)}
              className="
                text-gray-400
                hover:text-navyMid
                transition
              "
            >
              <FaPencilAlt size={12} />
            </button>
          </>
        )}
      </div>

      <p
        className="
          text-sm
          capitalize
          mb-5

          text-textMuted
          dark:text-gray-300
        "
      >
        {user.role || t.citizen}{" "}
      </p>

      {/* INFO */}

      <div className="w-full space-y-3 text-left">
        <EditableRow
          {...rowProps}
          icon={<FaEnvelope />}
          value={user.email}
          field="email"
          editable={false}
        />

        <EditableRow
          {...rowProps}
          icon={<FaPhone />}
          value={user.phoneNumber || t.addPhone}
          field="phoneNumber"
        />

        <EditableRow
          {...rowProps}
          icon={<FaMapMarkerAlt />}
          value={user.address || t.addAddress}
          field="address"
        />

        <div
          className="
            flex
            items-center
            gap-3

            text-textMuted
            dark:text-gray-300
          "
        >
          <span className="text-navyMid w-4 flex-shrink-0">
            <FaCalendarAlt />
          </span>

          <span className="text-sm">
            {t.joined} {formatDate(user.createdAt)}
          </span>
        </div>
      </div>

      {/* PASSWORD */}

      {!user.googleId && (
        <div className="w-full mt-5">
          {!showPasswordForm ? (
            <button
              onClick={() => setShowPasswordForm(true)}
              className="
                w-full

                bg-navyDark
                hover:bg-navyMid

                text-white

                py-2
                rounded-lg
                text-sm

                transition
              "
            >
              {t.changePassword}{" "}
            </button>
          ) : (
            <div className="space-y-2 text-left">
              <p
                className="
                  text-sm
                  font-medium

                  text-textDark
                  dark:text-white
                "
              >
                Change Password
              </p>

              {(["oldPassword", "newPassword", "confirmPassword"] as const).map(
                (field) => (
                  <input
                    key={field}
                    type="password"
                    placeholder={
                      field === "oldPassword"
                        ? t.currentPassword
                        : field === "newPassword"
                          ? t.newPassword
                          : t.confirmPassword
                    }
                    value={passwordForm[field]}
                    onChange={(e) =>
                      setPasswordForm((p) => ({
                        ...p,
                        [field]: e.target.value,
                      }))
                    }
                    className="
                    input
                    w-full
                    text-sm

                    bg-white
                    dark:bg-[#111827]

                    text-textDark
                    dark:text-white

                    border-gray-300
                    dark:border-gray-700
                  "
                  />
                ),
              )}

              <div className="flex gap-2 pt-1">
                <button
                  onClick={handlePasswordSubmit}
                  disabled={updatingPassword}
                  className="
                    flex-1

                    bg-navyDark
                    hover:bg-navyMid

                    text-white

                    py-2
                    rounded-lg
                    text-sm

                    transition

                    disabled:opacity-60
                  "
                >
                  {updatingPassword ? t.saving : t.save}
                </button>

                <button
                  onClick={() => {
                    setShowPasswordForm(false);

                    setPasswordForm({
                      oldPassword: "",
                      newPassword: "",
                      confirmPassword: "",
                    });
                  }}
                  className="
                    flex-1

                    border
                    border-gray-300
                    dark:border-gray-700

                    bg-white
                    dark:bg-[#111827]

                    text-textDark
                    dark:text-white

                    py-2
                    rounded-lg
                    text-sm

                    hover:bg-gray-50
                    dark:hover:bg-[#1f2937]

                    transition
                  "
                >
                  {t.cancel}
                </button>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
