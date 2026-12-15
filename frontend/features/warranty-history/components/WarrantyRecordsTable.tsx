import type { WarrantyRecord } from "../types";
import { WarrantyRecordRow } from "./WarrantyRecordRow";

const COLUMNS = ["Product", "Serial number", "Registered", "Expiry date", "Status"];

export function WarrantyRecordsTable({ records }: { records: WarrantyRecord[] }) {
  if (records.length === 0) {
    return (
      <p className="rounded-xl border border-dashed border-slate-300 bg-white p-10 text-center text-sm text-slate-500">
        You have no warranty records yet.
      </p>
    );
  }

  return (
    <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white p-5">
      <table className="w-full min-w-[720px] table-fixed text-left">
        <colgroup>
          <col className="w-[26%]" />
          <col className="w-[20%]" />
          <col className="w-[16%]" />
          <col className="w-[17%]" />
          <col />
        </colgroup>
        <thead>
          <tr className="bg-slate-50 text-xs font-semibold tracking-wide text-slate-500 uppercase">
            {COLUMNS.map((column) => (
              <th key={column} scope="col" className="px-6 py-4 first:rounded-l-lg last:rounded-r-lg">
                {column}
              </th>
            ))}
          </tr>
        </thead>
        {/* Gap between the header bar and the first row, as in the design. */}
        <tbody aria-hidden="true">
          <tr>
            <td colSpan={COLUMNS.length} className="h-5 p-0" />
          </tr>
        </tbody>
        <tbody>
          {records.map((record) => (
            <WarrantyRecordRow key={record.id} record={record} />
          ))}
        </tbody>
      </table>
    </div>
  );
}
