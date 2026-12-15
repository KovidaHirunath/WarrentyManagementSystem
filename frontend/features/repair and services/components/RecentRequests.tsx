import { formatDate, STATUS_STYLES } from "../format";
import type { RepairRequest } from "../types";

export function RecentRequests({ requests }: { requests: RepairRequest[] }) {
  if (requests.length === 0) {
    return (
      <p className="rounded-xl border border-slate-200 bg-white p-5 text-sm text-slate-500">
        You have no repair requests yet.
      </p>
    );
  }

  return (
    <ul className="space-y-4">
      {requests.map((request) => {
        const status = STATUS_STYLES[request.status];
        return (
          <li key={request.id} className="rounded-xl border border-slate-200 bg-white p-5">
            <h3 className="text-sm font-semibold text-slate-900">Repair #{request.id}</h3>
            <p className="mt-2 text-sm text-slate-500">{request.productName}</p>

            <span className={`mt-3 inline-block rounded-full px-3 py-1 text-xs font-semibold ${status.badge}`}>
              {status.label}
            </span>

            <p className="mt-4 text-xs text-slate-500">Last update</p>
            <p className="mt-1 text-sm text-slate-800">
              {request.lastUpdate} · {formatDate(request.lastUpdatedOn)}
            </p>
          </li>
        );
      })}
    </ul>
  );
}
