"use client";

import { useState, type ChangeEvent, type FormEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import type { RegisterFormErrors, RegisterFormValues, RoleOption } from "../types/auth.types";
import { validateRegister } from "../utils/validation";

interface RegisterFormProps {
  role: RoleOption;
  onBack: () => void;
}

const COMMON_FIELDS = [
  { name: "fullName", label: "Full name", type: "text", placeholder: "Enter your full name", autoComplete: "name" },
  { name: "email", label: "Email address", type: "email", placeholder: "you@example.com", autoComplete: "email" },
  { name: "password", label: "Password", type: "password", placeholder: "Create a password", autoComplete: "new-password" },
  { name: "confirmPassword", label: "Confirm password", type: "password", placeholder: "Re-enter your password", autoComplete: "new-password" },
] as const;

export default function RegisterForm({ role, onBack }: RegisterFormProps) {
  const router = useRouter();
  const [values, setValues] = useState<RegisterFormValues>({
    fullName: "",
    email: "",
    password: "",
    confirmPassword: "",
    extra: {},
  });
  const [errors, setErrors] = useState<RegisterFormErrors>({});
  const [serverError, setServerError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleCommonChange = (e: ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setValues((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: "" }));
  };

  const handleExtraChange = (e: ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setValues((prev) => ({ ...prev, extra: { ...prev.extra, [name]: value } }));
    setErrors((prev) => ({ ...prev, [name]: "" }));
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setServerError(null);

    const validationErrors = validateRegister(values, role.fields);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    // backend එකට යවන data එක
    const payload = {
      role: role.id,
      fullName: values.fullName.trim(),
      email: values.email.trim(),
      password: values.password,
      ...values.extra,
    };

    setIsSubmitting(true);
    try {
      // TODO: backend API එක හැදුවාම මේක connect කරන්න
      // const res = await fetch("/api/auth/register", {
      //   method: "POST",
      //   headers: { "Content-Type": "application/json" },
      //   body: JSON.stringify(payload),
      // });
      // if (!res.ok) throw new Error("Registration failed. Please try again.");

      console.log("Register payload:", payload);
      await new Promise((r) => setTimeout(r, 800)); // demo delay
      router.push("/login");
    } catch (err) {
      setServerError(err instanceof Error ? err.message : "Something went wrong.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const inputClass = (hasError: boolean) =>
    `h-10 w-full rounded-md border bg-white px-3 text-sm text-slate-800 placeholder:text-slate-400 outline-none transition focus:ring-2 ${
      hasError
        ? "border-red-400 focus:ring-red-100"
        : "border-slate-200 focus:border-[#2f6bff] focus:ring-[#2f6bff]/15"
    }`;

  const labelClass = "mb-2 block text-xs font-semibold text-[#16245a]";

  return (
    <div>
      <div className="mb-1 flex items-center justify-between">
        <p className="text-[11px] font-semibold uppercase tracking-wide text-slate-400">Step 2 of 2</p>
        <button type="button" onClick={onBack} className="text-xs font-semibold text-[#2f6bff] hover:underline">
          ← Change role
        </button>
      </div>

      <h1 className="text-[22px] font-bold text-[#16245a]">Create your account</h1>
      <p className="mb-6 mt-1 text-[13px] text-slate-500">
        Register as a <span className="font-semibold text-[#16245a]">{role.title.toLowerCase()}</span> to access your
        warranty portal.
      </p>

      <form onSubmit={handleSubmit} noValidate className="space-y-4">
        {serverError && (
          <div className="rounded-md border border-red-200 bg-red-50 px-3 py-2 text-xs text-red-600">{serverError}</div>
        )}

        {/* පොදු fields */}
        {COMMON_FIELDS.map((f) => (
          <div key={f.name}>
            <label htmlFor={f.name} className={labelClass}>{f.label}</label>
            <input
              id={f.name}
              name={f.name}
              type={f.type}
              autoComplete={f.autoComplete}
              placeholder={f.placeholder}
              value={values[f.name]}
              onChange={handleCommonChange}
              className={inputClass(!!errors[f.name])}
            />
            {errors[f.name] && <p className="mt-1 text-xs text-red-500">{errors[f.name]}</p>}
          </div>
        ))}

        {/* Role එකට අදාළ fields */}
        {role.fields.length > 0 && (
          <div className="border-t border-slate-100 pt-4">
            <p className="mb-3 text-xs font-semibold uppercase tracking-wide text-slate-400">{role.title} details</p>
            <div className="space-y-4">
              {role.fields.map((f) => (
                <div key={f.name}>
                  <label htmlFor={f.name} className={labelClass}>
                    {f.label}
                    {!f.required && <span className="ml-1 font-normal text-slate-400">(optional)</span>}
                  </label>
                  <input
                    id={f.name}
                    name={f.name}
                    type={f.type}
                    placeholder={f.placeholder}
                    value={values.extra[f.name] ?? ""}
                    onChange={handleExtraChange}
                    className={inputClass(!!errors[f.name])}
                  />
                  {errors[f.name] && <p className="mt-1 text-xs text-red-500">{errors[f.name]}</p>}
                </div>
              ))}
            </div>
          </div>
        )}

        <button
          type="submit"
          disabled={isSubmitting}
          className="mt-2 h-10 w-full rounded-md bg-[#2f6bff] px-3 text-sm font-semibold text-white transition hover:bg-[#2459e0] disabled:cursor-not-allowed disabled:opacity-70"
        >
          {isSubmitting ? "Creating account..." : "Create account"}
        </button>

        <p className="pt-2 text-center text-xs font-semibold text-[#2f6bff]">
          <Link href="/login" className="hover:underline">Already have an account? Sign in</Link>
        </p>
      </form>
    </div>
  );
}