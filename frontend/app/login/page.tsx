import type { Metadata } from "next";
import AuthLayout from "@/features/auth/components/AuthLayout";
import LoginForm from "@/features/auth/components/LoginForm";

export const metadata: Metadata = {
  title: "Sign in | WarrantyValuate",
};

export default function LoginPage() {
  return (
    <AuthLayout
      heading="Every warranty, in one place."
      subheading="Sign in to see your products, check warranty cover and follow your repair requests."
    >
      <h1 className="text-2xl font-bold text-[#16245a]">Welcome back</h1>
      <p className="mb-8 mt-1 text-sm text-slate-500">Sign in to manage your products and warranties.</p>

      <LoginForm />
    </AuthLayout>
  );
}
