import type { Product } from "./types";

// Mock data until the backend API exists. Replace getProducts() with a real
// fetch call later; the rest of the UI will not need to change.
const MOCK_PRODUCTS: Product[] = [
  { id: "1", name: "Smart TV 55 inch", serialNumber: "WV-TV-2024-0182", warrantyYears: 2, coverageUsed: 68, status: "active" },
  { id: "2", name: "Laptop Pro 14", serialNumber: "WV-LP-2024-0291", warrantyYears: 3, coverageUsed: 35, status: "active" },
  { id: "3", name: "Washing Machine X", serialNumber: "WV-WM-2023-0134", warrantyYears: 1, coverageUsed: 91, status: "expiring" },
  { id: "4", name: "Air Conditioner 12000", serialNumber: "WV-AC-2022-0088", warrantyYears: 2, coverageUsed: 100, status: "expired" },
  { id: "5", name: "Refrigerator Duo", serialNumber: "WV-RF-2024-0410", warrantyYears: 5, coverageUsed: 12, status: "active" },
  { id: "6", name: "Microwave Oven M2", serialNumber: "WV-MW-2023-0077", warrantyYears: 1, coverageUsed: 88, status: "expiring" },
  { id: "7", name: "Bluetooth Speaker", serialNumber: "WV-BS-2021-0019", warrantyYears: 1, coverageUsed: 100, status: "expired" },
  { id: "8", name: "Vacuum Cleaner V8", serialNumber: "WV-VC-2024-0355", warrantyYears: 2, coverageUsed: 20, status: "active" },
];

export async function getProducts(): Promise<Product[]> {
  return MOCK_PRODUCTS;
}
