import type { Metadata } from "next";
import AuthHeader from "@/features/auth/components/AuthHeader";
import RegisterFlow from "@/features/auth/components/RegisterFlow";

export const metadata: Metadata = {
  title: "Create account | WarrantyValuate",
};

export default function RegisterPage() {
  return (
    <div className="flex min-h-screen flex-col bg-[#f3f6fb]">
      <AuthHeader />

      <main className="flex flex-1 justify-center px-4 py-7">
        <div className="min-h-[475px] w-full max-w-[368px] rounded-xl border border-slate-200 bg-white px-9 py-6 shadow-sm">
          <RegisterFlow />
        </div>
      </main>
    </div>
  );
}