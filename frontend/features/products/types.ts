export type WarrantyStatus = "active" | "expiring" | "expired";

export interface Product {
  id: string;
  name: string;
  serialNumber: string;
  warrantyYears: number;
  /** Percentage of the warranty period already used, 0–100. */
  coverageUsed: number;
  status: WarrantyStatus;
}
