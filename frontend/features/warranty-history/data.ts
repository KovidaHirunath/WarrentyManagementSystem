import type { WarrantyRecord } from "./types";

// Mock data until the backend API exists. Replace getWarrantyRecords() with a
// real fetch call later; the rest of the UI will not need to change.
const MOCK_RECORDS: WarrantyRecord[] = [
  { id: "1", productName: "Smart TV 55 inch", serialNumber: "WV-TV-2024-0182", registeredAt: "2025-01-12", expiresAt: "2027-01-12" },
  { id: "2", productName: "Laptop Pro 14", serialNumber: "WV-LP-2024-0291", registeredAt: "2025-03-05", expiresAt: "2028-03-05" },
  { id: "3", productName: "Washing Machine X", serialNumber: "WV-WM-2023-0134", registeredAt: "2023-11-17", expiresAt: "2025-11-17" },
];

export async function getWarrantyRecords(): Promise<WarrantyRecord[]> {
  return MOCK_RECORDS;
}
