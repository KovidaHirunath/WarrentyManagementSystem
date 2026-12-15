"use client";

import { useState } from "react";
import { ISSUE_CATEGORIES, SERVICE_CENTERS } from "../data";
import type { NewRepairRequest, RepairableProduct } from "../types";

const inputClass =
  "w-full rounded-lg border border-slate-200 px-3.5 py-3 text-sm text-slate-800 " +
  "placeholder:text-slate-400 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100";

const labelClass = "mb-2 block text-sm font-semibold text-[#172554]";

const EMPTY_FORM: NewRepairRequest = { productId: "", issueCategory: "", serviceCenter: "", description: "" };

export function RepairRequestForm({
  products,
  initialProductId,
}: {
  products: RepairableProduct[];
  /** Pre-selected product, from /repairs?product=<id>. */
  initialProductId?: string;
}) {
  const [form, setForm] = useState<NewRepairRequest>({
    ...EMPTY_FORM,
    productId: products.some((p) => p.id === initialProductId) ? initialProductId! : "",
  });
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [loading, setLoading] = useState(false);

  function update(field: keyof NewRepairRequest, value: string) {
    setForm((prev) => ({ ...prev, [field]: value }));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setSuccess("");

    if (!form.productId || !form.issueCategory || !form.serviceCenter || !form.description.trim()) {
      setError("Please select a product, issue category and service center, and describe the issue.");
      return;
    }

    setLoading(true);
    try {
      const res = await fetch("/api/repairs", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();

      if (!res.ok) throw new Error(data.message);
      setSuccess(`Your repair request #${data.id} has been submitted.`);
      setForm(EMPTY_FORM);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong.");
    } finally {
      setLoading(false);
    }
  }

  // Grey text while a <select> still shows its placeholder option.
  const selectClass = (value: string) => `${inputClass} ${value ? "" : "text-slate-400"}`;

  return (
    <form onSubmit={handleSubmit} className="min-h-96 rounded-2xl border border-slate-200 bg-white p-8">
      <div className="space-y-6">
        <div>
          <label className={labelClass} htmlFor="product">Select registered product</label>
          <select
            id="product"
            className={selectClass(form.productId)}
            value={form.productId}
            onChange={(e) => update("productId", e.target.value)}
          >
            <option value="">Select a product</option>
            {products.map((p) => (
              <option key={p.id} value={p.id} className="text-slate-800">
                {p.name} — {p.serialNumber}
              </option>
            ))}
          </select>
        </div>

        <div className="grid grid-cols-1 gap-x-8 gap-y-6 md:grid-cols-2">
          <div>
            <label className={labelClass} htmlFor="issue">Issue category</label>
            <select
              id="issue"
              className={selectClass(form.issueCategory)}
              value={form.issueCategory}
              onChange={(e) => update("issueCategory", e.target.value)}
            >
              <option value="">Select issue</option>
              {ISSUE_CATEGORIES.map((c) => (
                <option key={c} value={c} className="text-slate-800">{c}</option>
              ))}
            </select>
          </div>

          <div>
            <label className={labelClass} htmlFor="center">Preferred service center</label>
            <select
              id="center"
              className={selectClass(form.serviceCenter)}
              value={form.serviceCenter}
              onChange={(e) => update("serviceCenter", e.target.value)}
            >
              <option value="">Choose center</option>
              {SERVICE_CENTERS.map((c) => (
                <option key={c} value={c} className="text-slate-800">{c}</option>
              ))}
            </select>
          </div>
        </div>

        <div>
          <label className={labelClass} htmlFor="description">Describe the issue</label>
          <textarea
            id="description"
            rows={2}
            className={`${inputClass} resize-y`}
            placeholder="Describe the problem you are experiencing"
            value={form.description}
            onChange={(e) => update("description", e.target.value)}
          />
        </div>
      </div>

      {error && <p className="mt-4 text-sm text-red-600" role="alert">{error}</p>}
      {success && <p className="mt-4 text-sm text-green-700" role="status">{success}</p>}

      <button
        type="submit"
        disabled={loading}
        className="mt-8 w-48 rounded-lg bg-blue-600 px-4 py-3 text-left text-sm font-semibold text-white hover:bg-blue-700 disabled:opacity-60"
      >
        {loading ? "Submitting..." : "Submit request"}
      </button>
    </form>
  );
}
