import { getLeads } from "@/actions/admin";
import { LeadStatusSelect } from "@/components/admin/lead-status-select";

export const instant = false;

export default async function LeadsPage({
  searchParams,
}: {
  searchParams: Promise<{ status?: string }>;
}) {
  const { status } = await searchParams;
  const currentFilter = status || "ALL";
  const leads = await getLeads(currentFilter);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="font-display text-3xl font-bold">Lead Management</h1>

        <div className="flex flex-wrap gap-2">
          {["ALL", "NEW", "CONTACTED", "CONVERTED", "LOST"].map((s) => (
            <a
              key={s}
              href={`/admin/leads?status=${s}`}
              className={`rounded px-4 py-2 text-sm font-semibold ${
                currentFilter === s
                  ? "bg-cherry text-white"
                  : "bg-gray-200 text-gray-700 hover:bg-gray-300"
              }`}
            >
              {s}
            </a>
          ))}
        </div>
      </div>

      <div className="overflow-hidden rounded-lg border border-gray-100 bg-white shadow-sm">
        <table className="w-full border-collapse text-left">
          <thead>
            <tr className="border-b border-gray-200 bg-gray-50 text-sm">
              <th className="p-4 font-semibold text-gray-600">Name</th>
              <th className="p-4 font-semibold text-gray-600">Contact</th>
              <th className="p-4 font-semibold text-gray-600">Course Enquired</th>
              <th className="p-4 font-semibold text-gray-600">Date</th>
              <th className="p-4 font-semibold text-gray-600">Status</th>
            </tr>
          </thead>
          <tbody>
            {leads.length === 0 ? (
              <tr>
                <td colSpan={5} className="p-8 text-center text-gray-500">
                  No leads found.
                </td>
              </tr>
            ) : (
              leads.map((lead) => (
                <tr key={lead.id} className="border-b border-gray-100 hover:bg-gray-50">
                  <td className="p-4 font-medium">{lead.name}</td>
                  <td className="p-4 text-sm">
                    {lead.phone}
                    {lead.email ? (
                      <>
                        <br />
                        <span className="text-gray-500">{lead.email}</span>
                      </>
                    ) : null}
                  </td>
                  <td className="p-4 text-sm">{lead.course || "General"}</td>
                  <td className="p-4 text-sm text-gray-500">
                    {new Date(lead.createdAt).toLocaleDateString()}
                  </td>
                  <td className="p-4">
                    <LeadStatusSelect leadId={lead.id} initialStatus={lead.status} />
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