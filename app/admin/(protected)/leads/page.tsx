import { getLeads } from "@/actions/admin";
import { LeadStatusSelect } from "@/components/admin/lead-status-select";

export const instant = false;

interface LeadDetails {
  dob?: string;
  cityState?: string;
  priorTraining?: string;
  heardFrom?: string;
  goal?: string;
  raw?: string;
}

function parseLeadDetails(message: string | null): LeadDetails {
  if (!message) return {};

  try {
    const parsed = JSON.parse(message);
    if (parsed && typeof parsed === "object") {
      return {
        dob: parsed.dob || undefined,
        cityState: parsed.cityState || undefined,
        priorTraining: parsed.priorTraining || undefined,
        heardFrom: parsed.heardFrom || undefined,
        goal: parsed.goal || undefined,
      };
    }
  } catch {
    // Fallback for pipe-separated strings ("DOB: ... | Location: ...")
  }

  const details: LeadDetails = {};
  const parts = message.split(" | ");
  for (const part of parts) {
    if (part.startsWith("DOB: ")) details.dob = part.slice(5);
    else if (part.startsWith("Location: ")) details.cityState = part.slice(10);
    else if (part.startsWith("Prior Acting/Dance Training: "))
      details.priorTraining = part.slice(29);
    else if (part.startsWith("Heard From: ")) details.heardFrom = part.slice(12);
    else if (part.startsWith("Goal: ")) details.goal = part.slice(6);
  }

  if (Object.keys(details).length === 0) {
    details.raw = message;
  }

  return details;
}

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

      <div className="overflow-x-auto rounded-lg border border-gray-100 bg-white shadow-sm">
        <table className="w-full min-w-[960px] border-collapse text-left">
          <thead>
            <tr className="border-b border-gray-200 bg-gray-50 text-sm">
              <th className="p-4 font-semibold text-gray-600">Applicant & Contact</th>
              <th className="p-4 font-semibold text-gray-600">DOB & Location</th>
              <th className="p-4 font-semibold text-gray-600">Programme & Background</th>
              <th className="p-4 font-semibold text-gray-600">Goal / Notes</th>
              <th className="p-4 font-semibold text-gray-600">Submitted</th>
              <th className="p-4 font-semibold text-gray-600">Status</th>
            </tr>
          </thead>
          <tbody>
            {leads.length === 0 ? (
              <tr>
                <td colSpan={6} className="p-8 text-center text-gray-500">
                  No leads found.
                </td>
              </tr>
            ) : (
              leads.map((lead) => {
                const details = parseLeadDetails(lead.message);
                return (
                  <tr
                    key={lead.id}
                    className="border-b border-gray-100 align-top hover:bg-gray-50"
                  >
                    <td className="p-4">
                      <p className="font-semibold text-gray-900">{lead.name}</p>
                      <p className="mt-0.5 text-sm text-gray-700">{lead.phone}</p>
                      {lead.email ? (
                        <p className="text-xs text-gray-500">{lead.email}</p>
                      ) : null}
                    </td>

                    <td className="p-4 text-sm text-gray-700">
                      <p>
                        <span className="font-medium text-gray-500">DOB:</span>{" "}
                        {details.dob || "—"}
                      </p>
                      <p className="mt-1">
                        <span className="font-medium text-gray-500">City/State:</span>{" "}
                        {details.cityState || "—"}
                      </p>
                    </td>

                    <td className="p-4 text-sm text-gray-700">
                      <p className="font-medium text-gray-900">
                        {lead.course || "General"}
                      </p>
                      <p className="mt-1">
                        <span className="font-medium text-gray-500">Prior Training:</span>{" "}
                        {details.priorTraining || "—"}
                      </p>
                      <p className="mt-0.5">
                        <span className="font-medium text-gray-500">Source:</span>{" "}
                        {details.heardFrom || "—"}
                      </p>
                    </td>

                    <td className="max-w-xs p-4 text-sm text-gray-700">
                      {details.goal ? (
                        <p className="whitespace-pre-wrap leading-relaxed">
                          {details.goal}
                        </p>
                      ) : details.raw ? (
                        <p className="whitespace-pre-wrap leading-relaxed">
                          {details.raw}
                        </p>
                      ) : (
                        <span className="text-gray-400">—</span>
                      )}
                    </td>

                    <td className="p-4 text-sm text-gray-500 whitespace-nowrap">
                      {new Date(lead.createdAt).toLocaleDateString("en-IN", {
                        day: "2-digit",
                        month: "short",
                        year: "numeric",
                      })}
                    </td>

                    <td className="p-4">
                      <LeadStatusSelect leadId={lead.id} initialStatus={lead.status} />
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}