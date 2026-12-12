import { formatDate, STATUS_STYLES } from "../format";
import type { WarrantyRecord } from "../types";

export function WarrantyHistoryTable({ records }: { records: WarrantyRecord[] }) {
  if (records.length === 0) {
    return <p className="py-10 text-center text-sm text-slate-500">You have no warranty records yet.</p>;
  }

  return (
    <table className="w-full text-left text-sm">
      <thead>
        <tr className="text-[11px] font-semibold tracking-wide text-slate-500 uppercase">
          <th scope="col" className="rounded-l-lg bg-slate-50 px-5 py-3.5">Product</th>
          <th scope="col" className="bg-slate-50 px-5 py-3.5">Serial number</th>
          <th scope="col" className="bg-slate-50 px-5 py-3.5">Registered</th>
          <th scope="col" className="bg-slate-50 px-5 py-3.5">Expiry date</th>
          <th scope="col" className="rounded-r-lg bg-slate-50 px-5 py-3.5">Status</th>
        </tr>
      </thead>
      <tbody className="divide-y divide-slate-200">
        {records.map((record) => {
          const status = STATUS_STYLES[record.status];
          return (
            <tr key={record.id} className="align-top">
              <td className="px-5 pt-5 pb-10">
                <p className="font-semibold text-slate-900">{record.productName}</p>
                {record.certificateUrl ? (
                  <a href={record.certificateUrl} download className="mt-3 inline-block text-xs font-semibold text-blue-600 hover:underline">
                    Download certificate
                  </a>
                ) : (
                  // TODO: certificates come from the backend; until then the button does nothing.
                  <button type="button" className="mt-3 text-xs font-semibold text-blue-600 hover:underline">
                    Download certificate
                  </button>
                )}
              </td>
              <td className="px-5 pt-5 text-slate-700">{record.serialNumber}</td>
              <td className="px-5 pt-5 text-slate-700">{formatDate(record.registeredOn)}</td>
              <td className="px-5 pt-5 text-slate-700">{formatDate(record.expiresOn)}</td>
              <td className={`px-5 pt-5 font-semibold ${status.text}`}>{status.label}</td>
            </tr>
          );
        })}
      </tbody>
    </table>
  );
}
