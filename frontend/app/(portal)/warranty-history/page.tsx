import { Suspense } from "react";
import { PageHeader } from "@/components/portal/PageHeader";
import { WarrantyHistoryTable } from "@/features/warrenty history/components/WarrantyHistoryTable";
import { getWarrantyHistory } from "@/features/warrenty history/data";

export default function WarrantyHistoryPage() {
  return (
    <>
      <PageHeader title="Warranty History" />

      <main className="space-y-6 px-10 py-6">
        <p className="text-sm text-slate-500">Manage your products, warranties and service requests</p>

        <section>
          <h2 className="text-lg font-semibold text-slate-900">Your warranty records</h2>
          <p className="mt-1 text-xs text-slate-500">View warranty periods and download available certificates.</p>

          <div className="mt-5 min-h-96 rounded-xl border border-slate-200 bg-white p-5">
            <Suspense fallback={<p className="text-sm text-slate-500">Loading your warranty records…</p>}>
              <WarrantyRecords />
            </Suspense>
          </div>
        </section>
      </main>
    </>
  );
}

async function WarrantyRecords() {
  const records = await getWarrantyHistory();
  return <WarrantyHistoryTable records={records} />;
}
