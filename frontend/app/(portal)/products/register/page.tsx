import { Suspense } from "react";
import { PageHeader } from "@/components/portal/PageHeader";
import RegisterProductForm from "@/features/products/components/RegisterProductForm";

export const metadata = { title: "Register Product | WarrantyValuate" };

export default function RegisterProductPage() {
  return (
    <>
      <PageHeader title="Register Product" />
      <section className="px-10 py-6">
        <p className="text-sm text-slate-500">Manage your products, warranties and service requests</p>
        <h2 className="mt-7 text-xl font-semibold text-[#172554]">Register a product</h2>
        <p className="mt-2 text-sm text-slate-500">
          Enter the details from your product and proof of purchase.
        </p>
        {/* The form uses today's date (new Date()), so it must be inside Suspense. */}
        <Suspense fallback={<p className="mt-6 text-sm text-slate-500">Loading form…</p>}>
          <RegisterProductForm />
        </Suspense>
      </section>
    </>
  );
}