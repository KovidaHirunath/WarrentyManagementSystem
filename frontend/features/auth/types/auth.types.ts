// ---------- Login ----------
export interface LoginFormValues {
  email: string;
  password: string;
}

export type LoginFormErrors = Partial<Record<keyof LoginFormValues, string>>;

// ---------- Register ----------
export type UserRole =
  | "customer"
  | "service_center"
  | "admin"
  | "manufacturer"
  | "seller";

export interface RoleField {
  name: string;
  label: string;
  type: "text" | "tel" | "url";
  placeholder: string;
  required: boolean;
}

export interface RoleOption {
  id: UserRole;
  title: string;
  description: string;
  fields: RoleField[];
}

export interface RegisterFormValues {
  fullName: string;
  email: string;
  password: string;
  confirmPassword: string;
  extra: Record<string, string>; // role එකට අදාළ fields
}

export type RegisterFormErrors = Record<string, string>;