"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

const sellers = ["Store A – Colombo", "Store B – Galle", "Store C – Matara", "Online store"];

const inputClass =
  "w-full rounded-lg border border-slate-200 px-3.5 py-3 text-sm text-slate-800 " +
  "placeholder:text-slate-400 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100";

const labelClass = "mb-2 block text-sm font-semibold text-[#172554]";

export default function RegisterProductForm() {
  const router = useRouter();
  const [form, setForm] = useState({
    serialNumber: "",
    activationCode: "",
    purchaseDate: "",
    seller: "",
  });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  function update(field: keyof typeof form, value: string) {
    setForm((prev) => ({ ...prev, [field]: value }));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");

    if (!form.serialNumber || !form.activationCode || !form.purchaseDate) {
      setError("Please fill in the serial number, activation code and purchase date.");
      return;
    }

    setLoading(true);
    try {
      const res = await fetch("/api/products/verify", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();

      if (!res.ok) throw new Error(data.message);
      router.push("/products");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="mt-6 max-w-[720px] rounded-2xl border border-slate-200 bg-white p-8"
    >
      <h3 className="text-lg font-semibold text-[#172554]">Product information</h3>

      <div className="mt-6 grid grid-cols-1 gap-x-10 gap-y-6 md:grid-cols-2">
        <div>
          <label className={labelClass} htmlFor="serial">Product serial number</label>
          <input
            id="serial"
            className={inputClass}
            placeholder="e.g. WV-TV-2024-0182"
            value={form.serialNumber}
            onChange={(e) => update("serialNumber", e.target.value)}
          />
        </div>

        <div>
          <label className={labelClass} htmlFor="code">One-time activation code</label>
          <input
            id="code"
            className={inputClass}
            placeholder="Enter code from inside the box"
            value={form.activationCode}
            onChange={(e) => update("activationCode", e.target.value)}
          />
        </div>

        <div>
          <label className={labelClass} htmlFor="date">Purchase date</label>
          <input
            id="date"
            type="date"
            className={inputClass}
            value={form.purchaseDate}
            max={new Date().toISOString().split("T")[0]}
            onChange={(e) => update("purchaseDate", e.target.value)}
          />
        </div>

        <div>
          <label className={labelClass} htmlFor="seller">Seller / store (optional)</label>
          <select
            id="seller"
            className={`${inputClass} ${form.seller ? "" : "text-slate-400"}`}
            value={form.seller}
            onChange={(e) => update("seller", e.target.value)}
          >
            <option value="">Select seller</option>
            {sellers.map((s) => (
              <option key={s} value={s} className="text-slate-800">{s}</option>
            ))}
          </select>
        </div>
      </div>

      <div className="mt-8 rounded-lg border border-slate-200 bg-slate-50 px-5 py-4">
        <p className="text-sm font-semibold text-[#172554]">Before you continue</p>
        <p className="mt-1 text-xs text-slate-500">
          Keep your purchase receipt. The activation code can only be used once.
        </p>
      </div>

      {error && <p className="mt-4 text-sm text-red-600">{error}</p>}

      <div className="mt-8 flex gap-5">
        <button
          type="submit"
          disabled={loading}
          className="w-48 rounded-lg bg-blue-600 py-3 text-left px-4 text-sm font-semibold text-white hover:bg-blue-700 disabled:opacity-60"
        >
          {loading ? "Verifying..." : "Verify product"}
        </button>
        <button
          type="button"
          onClick={() => router.back()}
          className="w-36 rounded-lg border border-slate-200 bg-white px-4 py-3 text-left text-sm font-semibold text-blue-600 hover:bg-slate-50"
        >
          Cancel
        </button>
      </div>
    </form>
  );
}