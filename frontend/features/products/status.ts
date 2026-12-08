import type { Product, WarrantyStatus } from "./types";

// One place for how each warranty status looks, so the badge and the
// coverage bar always agree.
export const STATUS_STYLES: Record<WarrantyStatus, { label: string; badge: string; bar: string }> = {
  active: { label: "Active", badge: "bg-green-50 text-green-600", bar: "bg-green-600" },
  expiring: { label: "Expiring soon", badge: "bg-amber-50 text-amber-600", bar: "bg-amber-500" },
  expired: { label: "Expired", badge: "bg-red-50 text-red-600", bar: "bg-red-500" },
};

// The four pills in "My warranty overview". Each one is also a filter.
export const FILTERS = [
  { key: "all", label: "All products", text: "text-blue-600", ring: "ring-blue-600", matches: () => true },
  { key: "active", label: "Active warranties", text: "text-green-600", ring: "ring-green-600", matches: (p: Product) => p.status !== "expired" },
  { key: "expiring", label: "Expiring soon", text: "text-amber-600", ring: "ring-amber-500", matches: (p: Product) => p.status === "expiring" },
  { key: "expired", label: "Expired warranties", text: "text-red-600", ring: "ring-red-500", matches: (p: Product) => p.status === "expired" },
] as const;

export type FilterKey = (typeof FILTERS)[number]["key"];

export function parseFilter(value: string | string[] | undefined): FilterKey {
  return FILTERS.find((f) => f.key === value)?.key ?? "all";
}
