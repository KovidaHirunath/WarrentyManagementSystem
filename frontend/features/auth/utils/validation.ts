import type {
  LoginFormErrors,
  LoginFormValues,
  RegisterFormErrors,
  RegisterFormValues,
  RoleField,
} from "../types/auth.types";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_REGEX = /^[0-9+\s-]{9,15}$/;
const URL_REGEX = /^https?:\/\/.+\..+/;

// ---------- Login ----------
export function validateLogin(values: LoginFormValues): LoginFormErrors {
  const errors: LoginFormErrors = {};

  if (!values.email.trim()) errors.email = "Email address is required.";
  else if (!EMAIL_REGEX.test(values.email)) errors.email = "Please enter a valid email address.";

  if (!values.password) errors.password = "Password is required.";
  else if (values.password.length < 6) errors.password = "Password must be at least 6 characters.";

  return errors;
}

// ---------- Register ----------
export function validateRegister(
  values: RegisterFormValues,
  roleFields: RoleField[]
): RegisterFormErrors {
  const errors: RegisterFormErrors = {};

  if (!values.fullName.trim()) errors.fullName = "Full name is required.";

  if (!values.email.trim()) errors.email = "Email address is required.";
  else if (!EMAIL_REGEX.test(values.email)) errors.email = "Please enter a valid email address.";

  if (!values.password) errors.password = "Password is required.";
  else if (values.password.length < 8) errors.password = "Password must be at least 8 characters.";

  if (!values.confirmPassword) errors.confirmPassword = "Please confirm your password.";
  else if (values.confirmPassword !== values.password) errors.confirmPassword = "Passwords do not match.";

  // role එකට අදාළ fields
  for (const field of roleFields) {
    const value = values.extra[field.name]?.trim() ?? "";

    if (field.required && !value) {
      errors[field.name] = `${field.label} is required.`;
      continue;
    }
    if (value && field.type === "tel" && !PHONE_REGEX.test(value)) {
      errors[field.name] = "Please enter a valid phone number.";
    }
    if (value && field.type === "url" && !URL_REGEX.test(value)) {
      errors[field.name] = "Please enter a valid URL (starting with https://).";
    }
  }

  return errors;
}