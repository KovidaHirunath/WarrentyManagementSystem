export type WarrantyRecordStatus = "active" | "expired";

export interface WarrantyRecord {
  id: string;
  productName: string;
  serialNumber: string;
  /** ISO date (YYYY-MM-DD) the product was registered. */
  registeredAt: string;
  /** ISO date (YYYY-MM-DD) the warranty ends. */
  expiresAt: string;
  /** Link to the certificate file, if one is available. */
  certificateUrl?: string;
}
