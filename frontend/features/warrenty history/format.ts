import type { WarrantyRecordStatus } from "./types";

const DATE_FORMAT = new Intl.DateTimeFormat("en-GB", {
  day: "2-digit",
  month: "short",
  year: "numeric",
  timeZone: "UTC",
});

/** "2025-01-12" → "12 Jan 2025" */
export function formatDate(isoDate: string): string {
  return DATE_FORMAT.format(new Date(`${isoDate}T00:00:00Z`));
}

export const STATUS_STYLES: Record<WarrantyRecordStatus, { label: string; text: string }> = {
  active: { label: "Active", text: "text-green-600" },
  expired: { label: "Expired", text: "text-red-600" },
};
