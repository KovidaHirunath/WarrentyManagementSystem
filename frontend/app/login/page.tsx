import type { Metadata } from "next";
import AuthHeader from "@/features/auth/components/AuthHeader";
import LoginForm from "@/features/auth/components/LoginForm";

export const metadata: Metadata = {
  title: "Sign in | WarrantyValuate",
};

export default function LoginPage() {
  return (
    <div className="flex min-h-screen flex-col bg-[#f3f6fb]">
      <AuthHeader />

      <main className="flex flex-1 justify-center px-4 py-7">
        <div className="w-full max-w-[368px] rounded-xl border border-slate-200 bg-white px-9 py-6 shadow-sm min-h-[475px]">
          <h1 className="text-[22px] font-bold text-[#16245a]">Welcome back</h1>
          <p className="mb-7 mt-1 text-[13px] text-slate-500">
            Sign in to manage your products and warranties.
          </p>

          <LoginForm />
        </div>
      </main>
    </div>
  );
}