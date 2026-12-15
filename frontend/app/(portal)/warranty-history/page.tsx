import { connection } from "next/server";
import { Suspense } from "react";
import { PageHeader } from "@/components/portal/PageHeader";
import { WarrantyRecordsTable } from "@/features/warranty-history/components/WarrantyRecordsTable";
import { getWarrantyRecords } from "@/features/warranty-history/data";

export default function WarrantyHistoryPage() {
  return (
    <>
      <PageHeader title="Warranty History" />

      <main className="space-y-8 px-10 py-6">
        <p className="text-sm text-slate-500">Manage your products, warranties and service requests</p>

        <section>
          <h2 className="text-lg font-semibold text-slate-900">Your warranty records</h2>
          <p className="mt-1 text-xs text-slate-500">View warranty periods and download available certificates.</p>

          <div className="mt-5">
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
  // Active/Expired depends on today's date, so render this part per request
  // instead of at build time. It stays inside <Suspense> above.
  await connection();
  const records = await getWarrantyRecords();
  return <WarrantyRecordsTable records={records} />;
}
