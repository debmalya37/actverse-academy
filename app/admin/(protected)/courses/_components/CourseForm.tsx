"use client";

import { useState } from "react";
import { upsertCourse } from "@/actions/courses";
import { Button } from "@/components/ui/button";

export function CourseForm({ initialData = null }: { initialData?: any }) {
  const isEditing = !!initialData;

  const [isDiscountActive, setIsDiscountActive] = useState<boolean>(
    Boolean(initialData?.isDiscountActive)
  );
  const [discountPrice, setDiscountPrice] = useState<string>(
    initialData?.discountPrice !== null && initialData?.discountPrice !== undefined
      ? String(initialData.discountPrice)
      : ""
  );

  const [isUspActive, setIsUspActive] = useState<boolean>(
    Boolean(initialData?.isUspActive)
  );
  const [uspContent, setUspContent] = useState<string>(
    initialData?.uspContent || ""
  );

  // Wrapper to pass the ID if we are editing
  const handleSubmit = async (formData: FormData) => {
    await upsertCourse(formData, initialData?.id);
  };

  return (
    <form
      action={handleSubmit}
      className="space-y-8 rounded-lg border border-gray-100 bg-white p-8 shadow-sm"
    >
      <input
        type="hidden"
        name="isDiscountActive"
        value={isDiscountActive ? "true" : "false"}
      />
      <input
        type="hidden"
        name="isUspActive"
        value={isUspActive ? "true" : "false"}
      />

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        {/* Basic Info */}
        <div className="space-y-4 border-b pb-6 md:col-span-2">
          <h2 className="text-xl font-bold text-cherry">Basic Details</h2>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <div>
              <label className="mb-1 block text-sm font-semibold">Course Name *</label>
              <input
                name="name"
                defaultValue={initialData?.name}
                required
                className="w-full rounded border p-2"
              />
            </div>
            <div>
              <label className="mb-1 block text-sm font-semibold">URL Slug *</label>
              <input
                name="slug"
                defaultValue={initialData?.slug}
                required
                className="w-full rounded border p-2"
                placeholder="e.g. one-month-foundation"
              />
            </div>
            <div>
              <label className="mb-1 block text-sm font-semibold">Category *</label>
              <select
                name="category"
                defaultValue={initialData?.category || "ACTING"}
                className="w-full rounded border p-2"
              >
                <option value="ACTING">Acting</option>
                <option value="WORKSHOPS">Workshops</option>
                <option value="DANCE">Dance</option>
              </select>
            </div>
            <div>
              <label className="mb-1 block text-sm font-semibold">Duration *</label>
              <input
                name="duration"
                defaultValue={initialData?.duration}
                required
                className="w-full rounded border p-2"
                placeholder="e.g. 1 Month"
              />
            </div>
            <div>
              <label className="mb-1 block text-sm font-semibold">
                Fee (₹) (Leave blank for &apos;On Request&apos;)
              </label>
              <input
                name="fee"
                type="number"
                defaultValue={initialData?.fee ?? ""}
                className="w-full rounded border p-2"
              />
            </div>

            {/* Discount Price & Toggle */}
            <div className="space-y-3 rounded-lg border border-gray-200 bg-gray-50 p-4">
              <div className="flex items-center justify-between gap-3">
                <div>
                  <span className="block text-sm font-semibold text-gray-900">
                    Discounted Price
                  </span>
                  <span className="block text-xs text-gray-500">
                    {isDiscountActive ? "Discount is ON" : "Discount is OFF"}
                  </span>
                </div>

                <button
                  type="button"
                  role="switch"
                  aria-checked={isDiscountActive}
                  aria-label="Toggle discounted price"
                  onClick={() => setIsDiscountActive((prev) => !prev)}
                  className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors ${
                    isDiscountActive ? "bg-cherry" : "bg-gray-300"
                  }`}
                >
                  <span
                    className={`pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow transition ${
                      isDiscountActive ? "translate-x-5" : "translate-x-0"
                    }`}
                  />
                </button>
              </div>

              <div>
                <label
                  htmlFor="discountPrice"
                  className="mb-1 block text-xs font-semibold text-gray-700"
                >
                  Final Discounted Price (₹)
                </label>
                <input
                  id="discountPrice"
                  name="discountPrice"
                  type="number"
                  min={0}
                  disabled={!isDiscountActive}
                  placeholder={
                    isDiscountActive
                      ? "Enter final discounted price"
                      : "Turn toggle ON to enter"
                  }
                  value={discountPrice}
                  onChange={(e) => setDiscountPrice(e.target.value)}
                  className="w-full rounded border bg-white p-2 disabled:cursor-not-allowed disabled:bg-gray-100 disabled:text-gray-400"
                />
              </div>
            </div>
          </div>
        </div>

        {/* USP Highlight Toggle & Textarea */}
        <div className="space-y-4 border-b pb-6 md:col-span-2">
          <div className="flex items-center justify-between gap-4 rounded-lg border border-gray-200 bg-gray-50 p-4">
            <div>
              <h2 className="text-base font-bold text-cherry">Course USP Highlight</h2>
              <p className="text-xs text-gray-500">
                {isUspActive
                  ? "ON — This USP content will appear on the course details page."
                  : "OFF — Toggle ON to add a unique selling point for this course."}
              </p>
            </div>

            <button
              type="button"
              role="switch"
              aria-checked={isUspActive}
              aria-label="Toggle course USP"
              onClick={() => setIsUspActive((prev) => !prev)}
              className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors ${
                isUspActive ? "bg-cherry" : "bg-gray-300"
              }`}
            >
              <span
                className={`pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow transition ${
                  isUspActive ? "translate-x-5" : "translate-x-0"
                }`}
              />
            </button>
          </div>

          {isUspActive && (
            <div>
              <label
                htmlFor="uspContent"
                className="mb-1 block text-sm font-semibold"
              >
                USP Content (Displays on course details page)
              </label>
              <textarea
                id="uspContent"
                name="uspContent"
                rows={4}
                value={uspContent}
                onChange={(e) => setUspContent(e.target.value)}
                placeholder="e.g. Guaranteed showreel shoot, 1-on-1 mentorship from working film directors, live theatre showcase..."
                className="w-full rounded border p-2.5 text-sm"
              />
            </div>
          )}
        </div>

        {/* Content */}
        <div className="space-y-4 border-b pb-6 md:col-span-2">
          <h2 className="text-xl font-bold text-cherry">Course Content</h2>
          <div>
            <label className="mb-1 block text-sm font-semibold">
              Short Blurb * (Displays on course cards)
            </label>
            <textarea
              name="blurb"
              defaultValue={initialData?.blurb}
              required
              className="h-20 w-full rounded border p-2"
            />
          </div>
          <div>
            <label className="mb-1 block text-sm font-semibold">
              Detailed Description
            </label>
            <textarea
              name="description"
              defaultValue={initialData?.description || ""}
              className="h-32 w-full rounded border p-2"
            />
          </div>
        </div>

        {/* SEO Management */}
        <div className="space-y-4 border-b pb-6 md:col-span-2">
          <h2 className="text-xl font-bold text-cherry">Advanced SEO</h2>
          <div>
            <label className="mb-1 block text-sm font-semibold">
              Tags (Comma separated)
            </label>
            <input
              name="tags"
              defaultValue={initialData?.tags?.join(", ")}
              className="w-full rounded border p-2"
              placeholder="acting, camera, mumbai"
            />
          </div>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <div>
              <label className="mb-1 block text-sm font-semibold">SEO Title</label>
              <input
                name="seoTitle"
                defaultValue={initialData?.seoTitle || ""}
                className="w-full rounded border p-2"
              />
            </div>
            <div>
              <label className="mb-1 block text-sm font-semibold">SEO Keywords</label>
              <input
                name="seoKeywords"
                defaultValue={initialData?.seoKeywords || ""}
                className="w-full rounded border p-2"
              />
            </div>
          </div>
          <div>
            <label className="mb-1 block text-sm font-semibold">
              SEO Meta Description
            </label>
            <textarea
              name="seoDescription"
              defaultValue={initialData?.seoDescription || ""}
              className="h-20 w-full rounded border p-2"
            />
          </div>
        </div>

        {/* Status & Submit */}
        <div className="flex items-center justify-between pt-4 md:col-span-2">
          <label className="flex cursor-pointer items-center gap-2 font-semibold">
            <input
              type="checkbox"
              name="isActive"
              defaultChecked={initialData ? initialData.isActive : true}
              className="h-5 w-5 accent-cherry"
            />
            Publish Course (Active)
          </label>
          <Button
            type="submit"
            className="bg-cherry px-8 text-white hover:bg-cherry-deep"
          >
            {isEditing ? "Update Course" : "Save Course"}
          </Button>
        </div>
      </div>
    </form>
  );
}