import type { WarrantyRecord } from "../types";
import { STATUS_STYLES, formatDate, getRecordStatus } from "../utils";
import { DownloadCertificateLink } from "./DownloadCertificateLink";

export function WarrantyRecordRow({ record }: { record: WarrantyRecord }) {
  const status = STATUS_STYLES[getRecordStatus(record)];

  return (
    <tr className="border-t border-slate-200 align-top text-sm text-slate-900">
      <td className="px-6 pt-3 pb-12">
        <p className="font-semibold">{record.productName}</p>
        <div className="mt-3">
          <DownloadCertificateLink url={record.certificateUrl} productName={record.productName} />
        </div>
      </td>
      <td className="px-6 pt-3">{record.serialNumber}</td>
      <td className="px-6 pt-3">
        <time dateTime={record.registeredAt}>{formatDate(record.registeredAt)}</time>
      </td>
      <td className="px-6 pt-3">
        <time dateTime={record.expiresAt}>{formatDate(record.expiresAt)}</time>
      </td>
      <td className={`px-6 pt-3 font-semibold ${status.text}`}>{status.label}</td>
    </tr>
  );
}
