"use client";

import Link from "next/link";
import { ROLES } from "../constants/roles";
import type { UserRole } from "../types/auth.types";

interface RoleSelectorProps {
  selected: UserRole | null;
  onSelect: (role: UserRole) => void;
  onContinue: () => void;
}

export default function RoleSelector({ selected, onSelect, onContinue }: RoleSelectorProps) {
  return (
    <div>
      <p className="mb-1 text-[11px] font-semibold uppercase tracking-wide text-slate-400">Step 1 of 2</p>
      <h1 className="text-[22px] font-bold text-[#16245a]">Create your account</h1>
      <p className="mb-6 mt-1 text-[13px] text-slate-500">Choose how you will use WarrantyValuate.</p>

      <div className="space-y-2.5" role="radiogroup" aria-label="Select your role">
        {ROLES.map((role) => {
          const isActive = selected === role.id;
          return (
            <button
              key={role.id}
              type="button"
              role="radio"
              aria-checked={isActive}
              onClick={() => onSelect(role.id)}
              className={`flex w-full items-start gap-3 rounded-lg border px-3.5 py-3 text-left transition ${
                isActive
                  ? "border-[#2f6bff] bg-[#2f6bff]/5 ring-2 ring-[#2f6bff]/15"
                  : "border-slate-200 hover:border-slate-300 hover:bg-slate-50"
              }`}
            >
              <span
                className={`mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full border ${
                  isActive ? "border-[#2f6bff]" : "border-slate-300"
                }`}
              >
                {isActive && <span className="h-2 w-2 rounded-full bg-[#2f6bff]" />}
              </span>
              <span>
                <span className="block text-sm font-semibold text-[#16245a]">{role.title}</span>
                <span className="block text-xs text-slate-500">{role.description}</span>
              </span>
            </button>
          );
        })}
      </div>

      <button
        type="button"
        onClick={onContinue}
        disabled={!selected}
        className="mt-6 h-10 w-full rounded-md bg-[#2f6bff] px-3 text-sm font-semibold text-white transition hover:bg-[#2459e0] disabled:cursor-not-allowed disabled:opacity-50"
      >
        Continue
      </button>

      <p className="pt-4 text-center text-xs font-semibold text-[#2f6bff]">
        <Link href="/login" className="hover:underline">Already have an account? Sign in</Link>
      </p>
    </div>
  );
}