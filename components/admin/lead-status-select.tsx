"use client";

import { useTransition } from "react";
import { updateLeadStatus } from "@/actions/admin";

const LEAD_STATUSES = ["NEW", "CONTACTED", "CONVERTED", "LOST"] as const;

export function LeadStatusSelect({
  leadId,
  initialStatus,
}: {
  leadId: string;
  initialStatus: string;
}) {
  const [isPending, startTransition] = useTransition();

  return (
    <select
      aria-label="Lead status"
      name="status"
      defaultValue={initialStatus}
      disabled={isPending}
      onChange={(e) => {
        const nextStatus = e.target.value;
        startTransition(async () => {
          await updateLeadStatus(leadId, nextStatus);
        });
      }}
      className="rounded border border-gray-300 bg-white p-1.5 text-sm disabled:opacity-60"
    >
      {LEAD_STATUSES.map((s) => (
        <option key={s} value={s}>
          {s}
        </option>
      ))}
    </select>
  );
}