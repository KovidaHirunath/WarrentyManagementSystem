import Link from "next/link";
import { FILTERS, type FilterKey } from "../status";
import type { Product } from "../types";

export function WarrantyOverview({ products, selected }: { products: Product[]; selected: FilterKey }) {
  return (
    <section className="rounded-xl border border-slate-200 bg-white p-6">
      <h2 className="text-lg font-semibold text-slate-900">My warranty overview</h2>
      <p className="mt-1 text-xs text-slate-500">Quick summary of your registered products</p>

      <div className="mt-4 grid grid-cols-2 gap-4 lg:grid-cols-4">
        {FILTERS.map((filter) => {
          const count = products.filter(filter.matches).length;
          const isSelected = filter.key === selected;
          return (
            <Link
              key={filter.key}
              href={filter.key === "all" ? "/products" : `/products?status=${filter.key}`}
              aria-current={isSelected ? "true" : undefined}
              className={`rounded-lg border border-slate-200 px-4 py-2 text-sm font-semibold ${filter.text} ${
                isSelected ? `ring-2 ${filter.ring}` : "hover:bg-slate-50"
              }`}
            >
              {filter.label} {String(count).padStart(2, "0")}
            </Link>
          );
        })}
      </div>
    </section>
  );
}
