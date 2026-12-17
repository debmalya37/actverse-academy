import { getBanners, createBanner } from "@/actions/banners";
import { BannerRowActions } from "@/components/admin/banner-actions";
import { Button } from "@/components/ui/button";

export const instant = false;

export default async function BannersAdminPage() {
  const banners = await getBanners();

  return (
    <div className="max-w-5xl space-y-8 pb-16">
      <div>
        <h1 className="font-display text-3xl font-bold">Flash Banners</h1>
        <p className="mt-1 text-sm text-gray-500">
          Create and toggle flash announcement banners shown on the home page.
        </p>
      </div>

      {/* Create Flash Banner Form */}
      <form
        action={createBanner}
        className="space-y-5 rounded-lg border border-gray-200 bg-white p-6 shadow-sm"
      >
        <h2 className="text-lg font-bold text-cherry">New Flash Banner</h2>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          <div>
            <label className="mb-1 block text-sm font-semibold">Badge (Optional)</label>
            <input
              name="badge"
              placeholder="e.g. Admissions Open"
              className="w-full rounded border p-2 text-sm"
            />
          </div>
          <div className="md:col-span-2">
            <label className="mb-1 block text-sm font-semibold">Headline *</label>
            <input
              name="title"
              required
              placeholder="e.g. Weekend Acting Workshop — Next Batch Starting Soon"
              className="w-full rounded border p-2 text-sm"
            />
          </div>
        </div>

        <div>
          <label className="mb-1 block text-sm font-semibold">Banner Message *</label>
          <textarea
            name="message"
            required
            rows={2}
            placeholder="Short announcement text displayed on the home page..."
            className="w-full rounded border p-2 text-sm"
          />
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          <div>
            <label className="mb-1 block text-sm font-semibold">Button Label (Optional)</label>
            <input
              name="ctaLabel"
              placeholder="e.g. Enquire Now"
              className="w-full rounded border p-2 text-sm"
            />
          </div>
          <div>
            <label className="mb-1 block text-sm font-semibold">Button Link (Optional)</label>
            <input
              name="ctaHref"
              placeholder="e.g. /contact or /courses"
              className="w-full rounded border p-2 text-sm"
            />
          </div>
          <div>
            <label className="mb-1 block text-sm font-semibold">Display Order</label>
            <input
              name="order"
              type="number"
              defaultValue={0}
              className="w-full rounded border p-2 text-sm"
            />
          </div>
        </div>

        <div className="flex items-center justify-between pt-2">
          <label className="flex cursor-pointer items-center gap-2 text-sm font-semibold">
            <input
              type="checkbox"
              name="isActive"
              defaultChecked
              className="h-4 w-4 accent-cherry"
            />
            Show immediately on home page
          </label>
          <Button type="submit" className="bg-cherry text-white hover:bg-cherry-deep">
            Publish Banner
          </Button>
        </div>
      </form>

      {/* Existing Banners List */}
      <div className="overflow-hidden rounded-lg border border-gray-200 bg-white shadow-sm">
        <table className="w-full border-collapse text-left">
          <thead>
            <tr className="border-b bg-gray-50 text-sm">
              <th className="p-4 font-semibold text-gray-600">Banner</th>
              <th className="p-4 font-semibold text-gray-600">CTA</th>
              <th className="p-4 font-semibold text-gray-600">Order</th>
              <th className="p-4 font-semibold text-gray-600">Status</th>
              <th className="p-4 font-semibold text-gray-600">Actions</th>
            </tr>
          </thead>
          <tbody>
            {banners.length === 0 ? (
              <tr>
                <td colSpan={5} className="p-8 text-center text-gray-500">
                  No flash banners created yet.
                </td>
              </tr>
            ) : (
              banners.map((b) => (
                <tr key={b.id} className="border-b align-top hover:bg-gray-50">
                  <td className="p-4">
                    {b.badge ? (
                      <span className="mb-1 inline-block rounded bg-cherry/10 px-2 py-0.5 text-xs font-semibold text-cherry">
                        {b.badge}
                      </span>
                    ) : null}
                    <p className="font-semibold text-gray-900">{b.title}</p>
                    <p className="mt-0.5 text-sm text-gray-600">{b.message}</p>
                  </td>
                  <td className="p-4 text-sm text-gray-700">
                    {b.ctaLabel ? (
                      <>
                        <span className="font-medium">{b.ctaLabel}</span>
                        {b.ctaHref ? (
                          <span className="block text-xs text-gray-500">{b.ctaHref}</span>
                        ) : null}
                      </>
                    ) : (
                      <span className="text-gray-400">—</span>
                    )}
                  </td>
                  <td className="p-4 text-sm text-gray-600">{b.order}</td>
                  <td className="p-4">
                    <span
                      className={`inline-block rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                        b.isActive
                          ? "bg-green-100 text-green-800"
                          : "bg-gray-200 text-gray-600"
                      }`}
                    >
                      {b.isActive ? "ACTIVE" : "OFF"}
                    </span>
                  </td>
                  <td className="p-4">
                    <BannerRowActions id={b.id} isActive={b.isActive} />
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}