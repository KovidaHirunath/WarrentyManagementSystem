"use client";

import { useState } from "react";
import StarRating from "./StarRating";
import { feedbackOptions } from "../data";
import { FeedbackFormData } from "../types";

const initialData: FeedbackFormData = { product: "", rating: 0, comments: "" };

export default function FeedbackForm() {
  const [form, setForm] = useState<FeedbackFormData>(initialData);
  const [error, setError] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!form.product) {
      setError("Please select a product or service.");
      return;
    }
    if (form.rating === 0) {
      setError("Please give a rating.");
      return;
    }

    setError("");
    // TODO: send to backend API when it is ready
    console.log("Feedback submitted:", form);
    setSubmitted(true);
    setForm(initialData);
  };

  const inputClass =
    "w-full rounded-md border border-slate-200 px-3 py-2.5 text-sm text-slate-700 " +
    "placeholder:text-slate-400 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-100";

  return (
    <form
      onSubmit={handleSubmit}
      className="min-h-[420px] space-y-5 rounded-xl border border-slate-200 bg-white p-6"
    >
      <div>
        <label className="mb-2 block text-sm font-semibold text-slate-900">
          What is your feedback about?
        </label>
        <select
          value={form.product}
          onChange={(e) => setForm({ ...form, product: e.target.value })}
          className={inputClass}
        >
          <option value="">Select product or service</option>
          {feedbackOptions.map((o) => (
            <option key={o.value} value={o.value}>
              {o.label}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label className="mb-2 block text-sm font-semibold text-slate-900">
          Rate your experience
        </label>
        <StarRating
          value={form.rating}
          onChange={(rating) => setForm({ ...form, rating })}
        />
      </div>

      <div>
        <label className="mb-2 block text-sm font-semibold text-slate-900">
          Comments
        </label>
        <textarea
          rows={3}
          value={form.comments}
          onChange={(e) => setForm({ ...form, comments: e.target.value })}
          placeholder="Tell us about your experience"
          className={inputClass}
        />
      </div>

      {error && <p className="text-sm text-red-600">{error}</p>}
      {submitted && (
        <p className="text-sm text-emerald-600">
          Thanks! Your feedback was submitted.
        </p>
      )}

      <button
        type="submit"
        className="rounded-md bg-blue-600 px-10 py-2.5 text-sm font-semibold text-white hover:bg-blue-700"
      >
        Submit feedback
      </button>
    </form>
  );
}