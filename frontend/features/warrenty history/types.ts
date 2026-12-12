export type WarrantyRecordStatus = "active" | "expired";

export interface WarrantyRecord {
  id: string;
  productName: string;
  serialNumber: string;
  /** ISO date (YYYY-MM-DD) the warranty was registered. */
  registeredOn: string;
  /** ISO date (YYYY-MM-DD) the warranty ends. */
  expiresOn: string;
  status: WarrantyRecordStatus;
  /** Link to the certificate file, or null if none is available yet. */
  certificateUrl: string | null;
}
