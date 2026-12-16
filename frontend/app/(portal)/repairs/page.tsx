import { Suspense } from "react";
import { PageHeader } from "@/components/portal/PageHeader";
import { RecentRequests } from "@/features/repair and services/components/RecentRequests";
import { RepairRequestForm } from "@/features/repair and services/components/RepairRequestForm";
import { getRecentRepairRequests, getRepairableProducts } from "@/features/repair and services/data";

export const metadata = { title: "Repairs & Service | WarrantyValuate" };

export default function RepairsPage({ searchParams }: PageProps<"/repairs">) {
  return (
    <>
      <PageHeader title="Repairs & Service" />

      <main className="px-10 py-6">
        <p className="text-sm text-slate-500">Manage your products, warranties and service requests</p>

        {/* Reads ?product= from the URL, so it must be inside Suspense. */}
        <Suspense fallback={<p className="mt-7 text-sm text-slate-500">Loading…</p>}>
          <RepairsContent searchParams={searchParams} />
        </Suspense>
      </main>
    </>
  );
}

async function RepairsContent({ searchParams }: Pick<PageProps<"/repairs">, "searchParams">) {
  const { product } = await searchParams;
  const [products, requests] = await Promise.all([getRepairableProducts(), getRecentRepairRequests()]);

  return (
    <div className="mt-7 grid grid-cols-1 gap-8 lg:grid-cols-[minmax(0,1fr)_340px]">
      <section>
        <h2 className="mb-4 text-xl font-semibold text-[#172554]">Request a repair</h2>
        <RepairRequestForm products={products} initialProductId={typeof product === "string" ? product : undefined} />
      </section>

      <section>
        <h2 className="mb-4 text-xl font-semibold text-[#172554]">Recent requests</h2>
        <RecentRequests requests={requests} />
      </section>
    </div>
  );
}
