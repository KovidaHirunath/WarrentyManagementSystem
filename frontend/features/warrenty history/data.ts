import type { WarrantyRecord } from "./types";

// Mock data until the backend API exists. Replace getWarrantyHistory() with a
// real fetch call later; the rest of the UI will not need to change.
const MOCK_RECORDS: WarrantyRecord[] = [
  {
    id: "1",
    productName: "Smart TV 55 inch",
    serialNumber: "WV-TV-2024-0182",
    registeredOn: "2025-01-12",
    expiresOn: "2027-01-12",
    status: "active",
    certificateUrl: null,
  },
  {
    id: "2",
    productName: "Laptop Pro 14",
    serialNumber: "WV-LP-2024-0291",
    registeredOn: "2025-03-05",
    expiresOn: "2028-03-05",
    status: "active",
    certificateUrl: null,
  },
  {
    id: "3",
    productName: "Washing Machine X",
    serialNumber: "WV-WM-2023-0134",
    registeredOn: "2023-11-17",
    expiresOn: "2025-11-17",
    status: "expired",
    certificateUrl: null,
  },
];

export async function getWarrantyHistory(): Promise<WarrantyRecord[]> {
  return MOCK_RECORDS;
}
