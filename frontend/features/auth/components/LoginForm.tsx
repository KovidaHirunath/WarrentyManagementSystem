"use client";

import { useState, type ChangeEvent, type FormEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import type { LoginFormErrors, LoginFormValues } from "../types/auth.types";
import { validateLogin } from "../utils/validation";

const initialValues: LoginFormValues = { email: "", password: "" };

export default function LoginForm() {
  const router = useRouter();
  const [values, setValues] = useState<LoginFormValues>(initialValues);
  const [errors, setErrors] = useState<LoginFormErrors>({});
  const [serverError, setServerError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setValues((prev) => ({ ...prev, [name]: value }));
    // type කරනකොට ඒ field එකේ error එක අයින් කරනවා
    setErrors((prev) => ({ ...prev, [name]: undefined }));
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setServerError(null);

    const validationErrors = validateLogin(values);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setIsSubmitting(true);
    try {
      // TODO: backend API එක හැදුවාම මේක connect කරන්න
      // const res = await fetch("/api/auth/login", {
      //   method: "POST",
      //   headers: { "Content-Type": "application/json" },
      //   body: JSON.stringify(values),
      // });
      // if (!res.ok) throw new Error("Invalid email or password.");

      await new Promise((r) => setTimeout(r, 800)); // demo delay
      router.push("/"); // login වුණාම යන්න ඕන page එක
    } catch (err) {
      setServerError(err instanceof Error ? err.message : "Something went wrong.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const inputClass = (hasError: boolean) =>
    `h-10 w-full rounded-md border bg-white px-3 text-sm text-slate-800 placeholder:text-slate-400 outline-none transition
     focus:ring-2 ${
       hasError
         ? "border-red-400 focus:ring-red-100"
         : "border-slate-200 focus:border-[#2f6bff] focus:ring-[#2f6bff]/15"
     }`;

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-4">
      {serverError && (
        <div className="rounded-md border border-red-200 bg-red-50 px-3 py-2 text-xs text-red-600">
          {serverError}
        </div>
      )}

      {/* Email */}
      <div>
        <label htmlFor="email" className="mb-2 block text-xs font-semibold text-[#16245a]">
          Email address
        </label>
        <input
          id="email"
          name="email"
          type="email"
          autoComplete="email"
          placeholder="you@example.com"
          value={values.email}
          onChange={handleChange}
          className={inputClass(!!errors.email)}
        />
        {errors.email && <p className="mt-1 text-xs text-red-500">{errors.email}</p>}
      </div>

      {/* Password */}
      <div>
        <label htmlFor="password" className="mb-2 block text-xs font-semibold text-[#16245a]">
          Password
        </label>
        <input
          id="password"
          name="password"
          type="password"
          autoComplete="current-password"
          placeholder="Enter your password"
          value={values.password}
          onChange={handleChange}
          className={inputClass(!!errors.password)}
        />
        {errors.password && <p className="mt-1 text-xs text-red-500">{errors.password}</p>}
      </div>

      {/* Submit */}
      <button
        type="submit"
        disabled={isSubmitting}
        className="mt-2 h-10 w-full rounded-md bg-[#2f6bff] px-3 text-sm font-semibold text-white transition hover:bg-[#2459e0] disabled:cursor-not-allowed disabled:opacity-70"
      >
        {isSubmitting ? "Signing in..." : "Sign in"}
      </button>

      <p className="pt-2 text-center text-xs font-semibold text-[#2f6bff]">
        <Link href="/register" className="hover:underline">
          New to WarrantyValuate? Create an account
        </Link>
      </p>
    </form>
  );
}