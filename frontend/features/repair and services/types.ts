export type RepairStatus = "submitted" | "in_progress" | "completed";

export interface RepairRequest {
  /** Shown to the customer, e.g. "RP-1048". */
  id: string;
  productName: string;
  status: RepairStatus;
  /** Short text for the latest step, e.g. "Technician assigned". */
  lastUpdate: string;
  /** ISO date (YYYY-MM-DD) of the latest step. */
  lastUpdatedOn: string;
}

/** A registered product the customer can request a repair for. */
export interface RepairableProduct {
  id: string;
  name: string;
  serialNumber: string;
}

/** What the form sends to POST /api/repairs. */
export interface NewRepairRequest {
  productId: string;
  issueCategory: string;
  serviceCenter: string;
  description: string;
}
