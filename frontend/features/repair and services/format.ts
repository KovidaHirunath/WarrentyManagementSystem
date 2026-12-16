import type { RepairStatus } from "./types";

const DATE_FORMAT = new Intl.DateTimeFormat("en-GB", {
  day: "numeric",
  month: "short",
  year: "numeric",
  timeZone: "UTC",
});

/** "2026-10-22" → "22 Oct 2026" */
export function formatDate(isoDate: string): string {
  return DATE_FORMAT.format(new Date(`${isoDate}T00:00:00Z`));
}

export const STATUS_STYLES: Record<RepairStatus, { label: string; badge: string }> = {
  submitted: { label: "Submitted", badge: "bg-blue-50 text-blue-700" },
  in_progress: { label: "In progress", badge: "bg-amber-50 text-amber-700" },
  completed: { label: "Completed", badge: "bg-green-50 text-green-700" },
};
