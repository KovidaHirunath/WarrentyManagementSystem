"use client";

import { useState } from "react";
import { ROLES } from "../constants/roles";
import type { UserRole } from "../types/auth.types";
import RoleSelector from "./RoleSelector";
import RegisterForm from "./RegisterForm";

export default function RegisterFlow() {
  const [selectedRole, setSelectedRole] = useState<UserRole | null>(null);
  const [step, setStep] = useState<1 | 2>(1);

  const role = ROLES.find((r) => r.id === selectedRole);

  if (step === 2 && role) {
    return <RegisterForm key={role.id} role={role} onBack={() => setStep(1)} />;
  }

  return (
    <RoleSelector
      selected={selectedRole}
      onSelect={setSelectedRole}
      onContinue={() => selectedRole && setStep(2)}
    />
  );
}