import type { RepairableProduct, RepairRequest } from "./types";

// Mock data until the backend API exists. Replace the get…() functions with
// real fetch calls later; the rest of the UI will not need to change.

// Same ids as the My Products mock data, so /repairs?product=<id> pre-selects
// the product when the customer comes from a product card.
const MOCK_PRODUCTS: RepairableProduct[] = [
  { id: "1", name: "Smart TV 55 inch", serialNumber: "WV-TV-2024-0182" },
  { id: "2", name: "Laptop Pro 14", serialNumber: "WV-LP-2024-0291" },
  { id: "3", name: "Washing Machine X", serialNumber: "WV-WM-2023-0134" },
  { id: "5", name: "Refrigerator Duo", serialNumber: "WV-RF-2024-0410" },
  { id: "6", name: "Microwave Oven M2", serialNumber: "WV-MW-2023-0077" },
  { id: "8", name: "Vacuum Cleaner V8", serialNumber: "WV-VC-2024-0355" },
];

const MOCK_REQUESTS: RepairRequest[] = [
  {
    id: "RP-1048",
    productName: "Smart TV 55 inch",
    status: "in_progress",
    lastUpdate: "Technician assigned",
    lastUpdatedOn: "2026-10-22",
  },
];

export const ISSUE_CATEGORIES = [
  "Does not power on",
  "Display / screen problem",
  "Sound problem",
  "Physical damage",
  "Performance issue",
  "Other",
];

export const SERVICE_CENTERS = [
  "Colombo Service Center",
  "Kandy Service Center",
  "Galle Service Center",
  "Kurunegala Service Center",
];

export async function getRepairableProducts(): Promise<RepairableProduct[]> {
  return MOCK_PRODUCTS;
}

export async function getRecentRepairRequests(): Promise<RepairRequest[]> {
  return MOCK_REQUESTS;
}
