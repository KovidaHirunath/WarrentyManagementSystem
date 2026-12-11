import { PageHeader } from "@/components/portal/PageHeader";
import { FeedbackForm, ThankYouCard } from "@/features/feedback";

export const metadata = { title: "Feedback | WarrantyValuate" };

export default function FeedbackPage() {
  return (
    <>
      {/* PageHeader shows "Customer Portal / {title}" as the breadcrumb itself. */}
      <PageHeader title="Feedback" />

      <div className="p-6">
        <h2 className="text-lg font-semibold text-slate-900">
          Share your feedback
        </h2>
        <p className="mb-5 mt-1 text-sm text-slate-500">
          Help us improve your warranty and service experience.
        </p>

        <div className="grid gap-6 lg:grid-cols-[1fr_280px]">
          <FeedbackForm />
          <ThankYouCard />
        </div>
      </div>
    </>
  );
}