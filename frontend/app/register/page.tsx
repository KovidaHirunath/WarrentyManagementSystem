import type { Metadata } from "next";
import AuthLayout from "@/features/auth/components/AuthLayout";
import RegisterFlow from "@/features/auth/components/RegisterFlow";

export const metadata: Metadata = {
  title: "Create account | WarrantyValuate",
};

export default function RegisterPage() {
  return (
    <AuthLayout
      heading="Protect what you buy."
      subheading="Create a free account to register products, keep track of warranties and request repairs online."
    >
      <RegisterFlow />
    </AuthLayout>
  );
}
