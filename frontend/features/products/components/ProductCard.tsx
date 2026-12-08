import Link from "next/link";
import { STATUS_STYLES } from "../status";
import type { Product } from "../types";

export function ProductCard({ product }: { product: Product }) {
  const status = STATUS_STYLES[product.status];
  const years = `${product.warrantyYears} ${product.warrantyYears === 1 ? "year" : "years"}`;

  return (
    <article className="rounded-xl border border-slate-200 bg-white p-5">
      <div className="flex items-start gap-4">
        <div className="flex size-16 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-blue-600">
          <svg viewBox="0 0 24 24" className="size-6" fill="none" stroke="currentColor" strokeWidth={2} aria-hidden="true">
            <rect x="3" y="3" width="18" height="18" rx="1" />
            <rect x="9" y="9" width="6" height="6" fill="currentColor" stroke="none" />
          </svg>
        </div>

        <div className="min-w-0 flex-1">
          <h3 className="truncate text-base font-semibold text-slate-900">{product.name}</h3>
          <p className="mt-2 text-xs text-slate-500">Serial: {product.serialNumber}</p>
        </div>

        <span className={`w-32 shrink-0 rounded-full px-3 py-1.5 text-xs font-medium ${status.badge}`}>
          {status.label}
        </span>
      </div>

      <dl className="mt-6 grid grid-cols-[1fr_2fr] gap-4">
        <div>
          <dt className="text-xs text-slate-500">Warranty term</dt>
          <dd className="mt-2 font-semibold text-slate-900">{years}</dd>
        </div>
        <div>
          <dt className="text-xs text-slate-500">Coverage used</dt>
          <dd className="mt-2 font-semibold text-slate-900">{product.coverageUsed}%</dd>
          <div
            className="mt-3 h-1.5 rounded-full bg-slate-100"
            role="progressbar"
            aria-label="Coverage used"
            aria-valuenow={product.coverageUsed}
            aria-valuemin={0}
            aria-valuemax={100}
          >
            <div className={`h-full rounded-full ${status.bar}`} style={{ width: `${product.coverageUsed}%` }} />
          </div>
        </div>
      </dl>

      <div className="mt-5 flex flex-wrap gap-x-16 gap-y-2 border-t border-slate-200 pt-4 text-sm font-semibold text-blue-600">
        <Link href={`/products/${product.id}`} className="hover:underline">View details</Link>
        <Link href={`/repairs?product=${product.id}`} className="hover:underline">Request repair</Link>
        {/* TODO: point this at the certificate endpoint once the backend has one. */}
        <button type="button" className="hover:underline">Download certificate</button>
      </div>
    </article>
  );
}
