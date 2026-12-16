import type { WarrantyRecord, WarrantyRecordStatus } from "./types";

// How each status looks in the table.
export const STATUS_STYLES: Record<WarrantyRecordStatus, { label: string; text: string }> = {
  active: { label: "Active", text: "text-green-600" },
  expired: { label: "Expired", text: "text-red-600" },
};

/** A warranty is active until the end of its expiry day. */
export function getRecordStatus(record: WarrantyRecord, now: Date = new Date()): WarrantyRecordStatus {
  const endOfExpiryDay = new Date(`${record.expiresAt}T23:59:59.999Z`);
  return now > endOfExpiryDay ? "expired" : "active";
}

const dateFormat = new Intl.DateTimeFormat("en-GB", {
  day: "2-digit",
  month: "short",
  year: "numeric",
  timeZone: "UTC",
});

/** "2025-01-12" -> "12 Jan 2025" */
export function formatDate(isoDate: string): string {
  return dateFormat.format(new Date(`${isoDate}T00:00:00Z`));
}
