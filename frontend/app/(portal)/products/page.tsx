import Link from "next/link";
import { Suspense } from "react";
import { PageHeader } from "@/components/portal/PageHeader";
import { ProductCard } from "@/features/products/components/ProductCard";
import { WarrantyOverview } from "@/features/products/components/WarrantyOverview";
import { getProducts } from "@/features/products/data";
import { FILTERS, parseFilter } from "@/features/products/status";

export default function ProductsPage({ searchParams }: PageProps<"/products">) {
  return (
    <>
      <PageHeader title="My Products" />

      <main className="space-y-8 px-10 py-6">
        <p className="text-sm text-slate-500">Manage your products, warranties and service requests</p>

        {/* Everything that depends on ?status= or on product data is inside
            Suspense, so the rest of the page can be shown instantly. */}
        <Suspense fallback={<p className="text-sm text-slate-500">Loading your products…</p>}>
          <ProductsContent searchParams={searchParams} />
        </Suspense>
      </main>
    </>
  );
}

async function ProductsContent({ searchParams }: Pick<PageProps<"/products">, "searchParams">) {
  const selected = parseFilter((await searchParams).status);
  const products = await getProducts();
  const filter = FILTERS.find((f) => f.key === selected)!;
  const visible = products.filter(filter.matches);

  return (
    <>
      <WarrantyOverview products={products} selected={selected} />

      <section>
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h2 className="text-lg font-semibold text-slate-900">My Products</h2>
            <p className="mt-1 text-xs text-slate-500">View product details, coverage and available actions.</p>
          </div>
          <Link
            href="/products/register"
            className="rounded-lg bg-blue-600 px-6 py-2.5 text-sm font-semibold text-white hover:bg-blue-700"
          >
            + Register new product
          </Link>
        </div>

        {visible.length > 0 ? (
          <div className="mt-5 grid gap-6 xl:grid-cols-2">
            {visible.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <p className="mt-5 rounded-xl border border-dashed border-slate-300 bg-white p-10 text-center text-sm text-slate-500">
            No products in this category.
          </p>
        )}
      </section>
    </>
  );
}
