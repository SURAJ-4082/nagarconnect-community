"use client";

import { useState, ChangeEvent } from "react";
import { MdClose } from "react-icons/md";
import { FaCheckCircle } from "react-icons/fa";
import { useCreateIssueByAdminMutation } from "@/redux/api/adminApi";
import toast from "react-hot-toast";
import LocationPicker from "@/components/shared/LocationPicker";

export default function AssignModal({ onClose }: { onClose: () => void }) {
  const [createIssue, { isLoading }] = useCreateIssueByAdminMutation();

  const [form, setForm] = useState({
    title: "",
    description: "",
    category: "",
    priority: "Medium",
    location: "",
    assignedLocation: "",
    department: "General",
  });
  const [images, setImages] = useState<File[]>([]);
  const [previews, setPreviews] = useState<string[]>([]);
  const [success, setSuccess] = useState(false);
  const [locationCoords, setLocationCoords] = useState<{
    lat: number;
    lng: number;
  } | null>(null);
  const [customCategory, setCustomCategory] = useState("");

  const handleChange = (
    e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>,
  ) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleFile = (e: ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);

    setImages(files);

    setPreviews(files.map((file) => URL.createObjectURL(file)));
  };

  const handleSubmit = async () => {
    if (!form.title || !form.description || !form.category) {
      toast.error("Title, description and category are required");
      return;
    }

    const formData = new FormData();
    Object.entries({
      ...form,
      category: form.category === "other" ? customCategory : form.category,
    }).forEach(([key, val]) => formData.append(key, val));
    images.forEach((img) => {
      formData.append("images", img);
    });
    if (locationCoords) {
      formData.append("locationCoords", JSON.stringify(locationCoords));
    }

    try {
      await createIssue(formData).unwrap();
      setSuccess(true);
      toast.success("Issue created successfully");
      setTimeout(() => {
        setSuccess(false);
        onClose();
      }, 1200);
    } catch (err: any) {
      toast.error(err?.data?.message || "Failed to create issue");
    }
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto shadow-2xl">
        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100">
          <div>
            <h2 className="text-lg font-semibold text-textDark">
              Create Issue
            </h2>
            <p className="text-xs text-textMuted mt-0.5">
              On behalf of a citizen without technology access
            </p>
          </div>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-textDark transition"
          >
            <MdClose size={22} />
          </button>
        </div>

        <div className="p-6 space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="sm:col-span-2">
              <label className="block text-xs font-medium text-textMuted mb-1.5">
                Issue Title *
              </label>
              <input
                name="title"
                value={form.title}
                onChange={handleChange}
                placeholder="e.g. Street light broken near ward 5"
                className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm outline-none focus:border-navyMid"
              />
            </div>

            <div className="sm:col-span-2">
              <label className="block text-xs font-medium text-textMuted mb-1.5">
                Description *
              </label>
              <textarea
                name="description"
                value={form.description}
                onChange={handleChange}
                rows={3}
                placeholder="Describe the issue in detail..."
                className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm outline-none focus:border-navyMid resize-none"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-textMuted mb-1.5">
                Category *
              </label>

              <select
                name="category"
                value={form.category}
                onChange={(e) => {
                  handleChange(e);

                  if (e.target.value !== "other") {
                    setCustomCategory("");
                  }
                }}
                className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm outline-none focus:border-navyMid"
              >
                <option value="">Select category</option>

                {["road", "water", "electricity", "garbage"].map((c) => (
                  <option key={c} value={c}>
                    {c.charAt(0).toUpperCase() + c.slice(1)}
                  </option>
                ))}

                <option value="other">Other</option>
              </select>

              {form.category === "other" && (
                <input
                  type="text"
                  value={customCategory}
                  onChange={(e) => setCustomCategory(e.target.value)}
                  placeholder="Enter custom category"
                  className="w-full mt-3 border border-gray-200 rounded-lg px-3 py-2 text-sm outline-none focus:border-navyMid"
                />
              )}
            </div>

            <div>
              <label className="block text-xs font-medium text-textMuted mb-1.5">
                Priority
              </label>
              <select
                name="priority"
                value={form.priority}
                onChange={handleChange}
                className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm outline-none focus:border-navyMid"
              >
                {["Low", "Medium", "High"].map((p) => (
                  <option key={p}>{p}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-medium text-textMuted mb-1.5">
                Department
              </label>
              <select
                name="department"
                value={form.department}
                onChange={handleChange}
                className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm outline-none focus:border-navyMid"
              >
                {[
                  "Public Works",
                  "Sanitation",
                  "Water Department",
                  "General",
                  "Others",
                ].map((d) => (
                  <option key={d}>{d}</option>
                ))}
              </select>
            </div>

            <div className="sm:col-span-2">
              <label className="block text-xs font-medium text-textMuted mb-1.5">
                Location
              </label>
              <LocationPicker
                value={form.location}
                onChange={(address, coords) => {
                  setForm((prev) => ({ ...prev, location: address }));
                  setLocationCoords(coords.lat ? coords : null);
                }}
              />
            </div>

            <div className="sm:col-span-2">
              <label className="block text-xs font-medium text-textMuted mb-1.5">
                Assigned Location
              </label>
              <input
                name="assignedLocation"
                value={form.assignedLocation}
                onChange={handleChange}
                placeholder="e.g. Kathmandu Ward 5, Lalitpur"
                className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm outline-none focus:border-navyMid"
              />
            </div>

            <div className="sm:col-span-2">
              <label className="block text-xs font-medium text-textMuted mb-1.5">
                Image (optional)
              </label>
              {previews.length > 0 ? (
                <div className="grid grid-cols-2 gap-3">
                  {previews.map((img, index) => (
                    <img
                      key={index}
                      src={img}
                      className="h-40 w-full object-cover rounded-lg"
                    />
                  ))}
                </div>
              ) : (
                <>
                  <p className="text-sm text-textMuted mb-2">
                    Drag & drop or click to upload
                  </p>

                  <label className="text-xs text-navyMid cursor-pointer hover:text-navyDark">
                    Browse Files
                    <input
                      type="file"
                      accept="image/*"
                      multiple
                      onChange={handleFile}
                      className="hidden"
                    />
                  </label>
                </>
              )}
            </div>
          </div>
        </div>

        <div className="flex items-center justify-between px-6 py-4 border-t border-gray-100">
          <p className="text-xs text-textMuted">
            Issue will be created as Assigned status
          </p>
          <div className="flex gap-2">
            <button
              onClick={onClose}
              className="px-4 py-2 text-sm border border-gray-200 rounded-lg hover:bg-gray-50 transition"
            >
              Cancel
            </button>
            <button
              onClick={handleSubmit}
              disabled={isLoading}
              className="flex items-center gap-1.5 px-4 py-2 text-sm bg-navyMid text-white rounded-lg hover:bg-navyDark transition disabled:opacity-50"
            >
              {success ? (
                <>
                  <FaCheckCircle size={14} /> Created
                </>
              ) : isLoading ? (
                "Creating..."
              ) : (
                "Create Issue"
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
