"use client";

import { useState, useEffect, ChangeEvent, FormEvent } from "react";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import {
  useCreateIssueMutation,
  useGetCategoriesQuery,
} from "@/redux/api/issueApi";
import LocationPicker from "@/components/shared/LocationPicker";
import { useLanguage } from "@/context/LanguageContext";
import { translateText } from "@/utils/translateText";
export default function SubmitIssuePage() {

  const router = useRouter();
  const { language } = useLanguage();
  const [translatedTexts, setTranslatedTexts] = useState<any>({});
  const [createIssue, { isLoading }] = useCreateIssueMutation();
  const { data } = useGetCategoriesQuery(undefined);
  const [form, setForm] = useState({

    title: "",
    category: "",
    customCategory: "",
    description: "",
    priority: "",
    location: "",

    locationCoords: null as {
      lat: number;
      lng: number;
    } | null,

    images: [] as File[],
  });

  const [previews, setPreviews] = useState<string[]>([]);

  /*
TRANSLATIONS
  */

  useEffect(() => {
    async function loadTranslations() {
      const result = {
        submitIssue: await translateText("Submit Issue", language),

        reportIssueDescription: await translateText(
          "Report a community issue with detailed information",
          language,
        ),

        issueTitle: await translateText("Issue Title", language),
        enterIssueTitle: await translateText("Enter issue title", language),
        category: await translateText("Category", language),
        selectCategory: await translateText("Select category", language),
        other: await translateText("Other", language),
        customCategory: await translateText("Custom Category", language),
        enterCustomCategory: await translateText(
          "Enter custom category",
          language,
        ),

        description: await translateText("Description", language),
        describeIssue: await translateText("Describe the issue", language),
        uploadImages: await translateText("Upload Images", language),
        dragDropImages: await translateText(
          "Drag & Drop images here",
          language,
        ),

        browseFiles: await translateText("Browse Files", language),
        useCamera: await translateText("Use Camera", language),
        priority: await translateText("Priority", language),
        selectPriority: await translateText("Select priority", language),
        low: await translateText("Low", language),
        medium: await translateText("Medium", language),
        high: await translateText("High", language),
        location: await translateText("Location", language),
        submitting: await translateText("Submitting...", language),
        issueSubmitted: await translateText(
          "Issue submitted successfully",
          language,
        ),

        failed: await translateText("Failed", language),

        fillRequiredFields: await translateText(
          "Please fill required fields",
          language,
        ),
      };

      setTranslatedTexts(result);
    }

    loadTranslations();
  }, [language]);

  /*
    INPUT CHANGE
  */

  const handleChange = (
    e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>,
  ) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  /*
    FILE HANDLER
  */

  const handleFiles = (files: FileList) => {
    const fileArray = Array.from(files);

    setForm((prev) => ({
      ...prev,
      images: [...prev.images, ...fileArray],
    }));

    const imageUrls = fileArray.map((file) => URL.createObjectURL(file));

    setPreviews((prev) => [...prev, ...imageUrls]);
  };

  /*
    INPUT FILE
  */

  const handleFileInput = (e: ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      handleFiles(e.target.files);
    }
  };

  /*
    DROP
  */

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();

    if (e.dataTransfer.files) {
      handleFiles(e.dataTransfer.files);
    }
  };

  /*
    REMOVE IMAGE
  */

  const removeImage = (index: number) => {
    setForm((prev) => ({
      ...prev,

      images: prev.images.filter((_, i) => i !== index),
    }));

    setPreviews((prev) => prev.filter((_, i) => i !== index));
  };

  /*
    SUBMIT
  */

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();

    if (!form.title || !form.description || !form.category) {
      return toast.error(
        translatedTexts.fillRequiredFields || "Please fill required fields",
      );
    }

    try {
      const formData = new FormData();
      
      formData.append("title", form.title);
      formData.append("category", form.category);
      formData.append("description", form.description);
      formData.append("priority", form.priority);
      formData.append("location", form.location);

      if (form.locationCoords) {
        formData.append("locationCoords", JSON.stringify(form.locationCoords));
      }

      if (form.category === "other") {
        formData.append("customCategory", form.customCategory);
      }

      form.images.forEach((image) => {
        formData.append("images", image);
      });

      console.log("Frontend Priority", form.priority)

      await createIssue(formData).unwrap();

      toast.success(
        translatedTexts.issueSubmitted || "Issue submitted successfully",
      );

      router.push("/dashboard/my-reports");
    } catch (err: any) {
      toast.error(err?.data?.message || translatedTexts.failed || "Failed");
    }
  };

  return (
    <div
      className="
        max-w-5xl
        mx-auto

        rounded-2xl
        border

        bg-white
        dark:bg-[#1f2937]

        border-gray-200
        dark:border-gray-700

        shadow-sm

        p-4
        sm:p-6
        lg:p-8

        transition-colors
      "
    >
      {/* HEADER */}

      <div className="mb-8">
        <h1
          className="
            text-2xl
            sm:text-3xl
            font-bold

            text-textDark
            dark:text-white
          "
        >
          {translatedTexts.submitIssue || "Submit Issue"}
        </h1>

        <p
          className="
            mt-2
            text-sm

            text-textMuted
            dark:text-gray-300
          "
        >
          {translatedTexts.reportIssueDescription ||
            "Report a community issue with detailed information"}
        </p>
      </div>

      {/* FORM */}

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* TITLE */}

        <div>
          <label
            className="
              block
              mb-2
              text-sm
              font-medium

              text-textDark
              dark:text-white
            "
          >
            {translatedTexts.issueTitle || "Issue Title"}
          </label>

          <input
            name="title"
            value={form.title}
            onChange={handleChange}
            placeholder={translatedTexts.enterIssueTitle || "Enter issue title"}
            className="
              w-full

              rounded-xl
              border

              bg-white
              dark:bg-[#111827]

              border-gray-200
              dark:border-gray-700

              text-textDark
              dark:text-white

              px-4
              py-3

              outline-none

              focus:ring-2
              focus:ring-navyMid
            "
          />
        </div>

        {/* CATEGORY */}

        <div>
          <label
            className="
              block
              mb-2
              text-sm
              font-medium

              text-textDark
              dark:text-white
            "
          >
            {translatedTexts.category || "Category"}
          </label>

          <select
            name="category"
            value={form.category}
            onChange={handleChange}
            className="
              w-full

              rounded-xl
              border

              bg-white
              dark:bg-[#111827]

              border-gray-200
              dark:border-gray-700

              text-textDark
              dark:text-white

              px-4
              py-3

              outline-none

              focus:ring-2
              focus:ring-navyMid
            "
          >
            <option value="">
              {translatedTexts.selectCategory || "Select category"}
            </option>

            {data?.categories?.map((cat: string) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}

            <option value="other">{translatedTexts.other || "Other"}</option>
          </select>
        </div>

        {/* CUSTOM CATEGORY */}

        {form.category === "other" && (
          <div>
            <label
              className="
                block
                mb-2
                text-sm
                font-medium

                text-textDark
                dark:text-white
              "
            >
              {translatedTexts.customCategory || "Custom Category"}
            </label>

            <input
              name="customCategory"
              value={form.customCategory}
              onChange={handleChange}
              placeholder={
                translatedTexts.enterCustomCategory || "Enter custom category"
              }
              className="
                w-full

                rounded-xl
                border

                bg-white
                dark:bg-[#111827]

                border-gray-200
                dark:border-gray-700

                text-textDark
                dark:text-white

                px-4
                py-3

                outline-none

                focus:ring-2
                focus:ring-navyMid
              "
            />
          </div>
        )}

        {/* DESCRIPTION */}

        <div>
          <label
            className="
              block
              mb-2
              text-sm
              font-medium

              text-textDark
              dark:text-white
            "
          >
            {translatedTexts.description || "Description"}
          </label>

          <textarea
            name="description"
            value={form.description}
            onChange={handleChange}
            placeholder={translatedTexts.describeIssue || "Describe the issue"}
            className="
              w-full
              h-36

              resize-none

              rounded-xl
              border

              bg-white
              dark:bg-[#111827]

              border-gray-200
              dark:border-gray-700

              text-textDark
              dark:text-white

              px-4
              py-3

              outline-none

              focus:ring-2
              focus:ring-navyMid
            "
          />
        </div>

        {/* IMAGE */}

        <div>
          <label
            className="
              block
              mb-2
              text-sm
              font-medium

              text-textDark
              dark:text-white
            "
          >
            {translatedTexts.uploadImages || "Upload Images"}
          </label>

          <div
            onDragOver={(e) => e.preventDefault()}
            onDrop={handleDrop}
            className="
              rounded-2xl
              border-2
              border-dashed

              p-6
              sm:p-8

              text-center

              bg-gray-50
              dark:bg-[#111827]

              border-gray-300
              dark:border-gray-700
            "
          >
            <p
              className="
                text-sm
                text-textMuted
                dark:text-gray-300
              "
            >
              {translatedTexts.dragDropImages || "Drag & Drop images here"}
            </p>

            {/* BUTTONS */}

            <div className="flex flex-wrap justify-center gap-3 mt-5">
              {/* GALLERY */}

              <input
                type="file"
                accept="image/*"
                multiple
                onChange={handleFileInput}
                className="hidden"
                id="galleryInput"
              />

              <label
                htmlFor="galleryInput"
                className="
                  px-5
                  py-2.5

                  rounded-xl

                  bg-navyMid
                  hover:bg-navyDark

                  text-white
                  text-sm

                  transition

                  cursor-pointer
                "
              >
                {translatedTexts.browseFiles || "Browse Files"}
              </label>

              {/* CAMERA */}

              <input
                type="file"
                accept="image/*"
                capture
                multiple
                onChange={handleFileInput}
                className="hidden"
                id="cameraInput"
              />

              {/* <label
                htmlFor="cameraInput"
                className="
                  px-5
                  py-2.5

                  rounded-xl

                  bg-green-600
                  hover:bg-green-700

                  text-white
                  text-sm

                  transition

                  cursor-pointer
                "
              >
                 {translatedTexts.useCamera || "Use Camera"}
              </label> */}
            </div>

            {/* PREVIEW */}

            {previews.length > 0 && (
              <div
                className="
                  grid
                  grid-cols-2
                  sm:grid-cols-3
                  lg:grid-cols-4

                  gap-4
                  mt-6
                "
              >
                {previews.map((img, index) => (
                  <div key={index} className="relative">
                    <img
                      src={img}
                      alt="preview"
                      className="
                          h-32
                          w-full

                          object-cover
                          rounded-xl
                        "
                    />

                    <button
                      type="button"
                      onClick={() => removeImage(index)}
                      className="
                          absolute
                          top-2
                          right-2

                          w-7
                          h-7

                          rounded-full

                          bg-red-500
                          text-white

                          text-sm
                        "
                    >
                      ✕
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* PRIORITY */}

        <div>
          <label
            className="
              block
              mb-2
              text-sm
              font-medium

              text-textDark
              dark:text-white
            "
          >
            {translatedTexts.priority || "Priority"}
          </label>

          <select
            name="priority"
            value={form.priority}
            onChange={handleChange}
            className="
              w-full

              rounded-xl
              border

              bg-white
              dark:bg-[#111827]

              border-gray-200
              dark:border-gray-700

              text-textDark
              dark:text-white

              px-4
              py-3

              outline-none

              focus:ring-2
              focus:ring-navyMid
            "
          >
            <option value="">
              {translatedTexts.autoDetect || "Auto Detect (AI Recommend)"}
            </option>

            <option value="Low">{translatedTexts.low || "Low"}</option>

            <option value="Medium">{translatedTexts.medium || "Medium"}</option>

            <option value="High">{translatedTexts.high || "High"}</option>
          </select>
        </div>

        {/* LOCATION */}

        <div>
          <label
            className="
              block
              mb-2
              text-sm
              font-medium

              text-textDark
              dark:text-white
            "
          >
            {translatedTexts.location || "Location"}
          </label>

          <LocationPicker
            value={form.location}
            onChange={(address, coords) =>
              setForm((prev) => ({
                ...prev,
                location: address,

                locationCoords: coords.lat ? coords : null,
              }))
            }
          />
        </div>

        {/* BUTTON */}

        <button
          type="submit"
          disabled={isLoading}
          className="
            w-full
            sm:w-auto

            rounded-xl

            bg-navyMid
            hover:bg-navyDark

            text-white

            px-8
            py-3

            transition

            disabled:opacity-50
          "
        >
          {isLoading
            ? translatedTexts.submitting || "Submitting..."
            : translatedTexts.submitIssue || "Submit Issue"}
        </button>
      </form>
    </div>
  );
}
