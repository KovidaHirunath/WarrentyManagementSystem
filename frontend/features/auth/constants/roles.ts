import type { RoleOption } from "../types/auth.types";

export const ROLES: RoleOption[] = [
  {
    id: "customer",
    title: "Customer",
    description: "Register products and track your warranties.",
    fields: [
      { name: "phone", label: "Phone number", type: "tel", placeholder: "07X XXX XXXX", required: true },
      { name: "address", label: "Address", type: "text", placeholder: "Enter your address", required: false },
    ],
  },
  {
    id: "service_center",
    title: "Service Center Staff",
    description: "Handle repairs and service requests.",
    fields: [
      { name: "serviceCenterName", label: "Service center name", type: "text", placeholder: "Enter service center name", required: true },
      { name: "employeeId", label: "Employee ID", type: "text", placeholder: "e.g. SC-1024", required: true },
      { name: "phone", label: "Phone number", type: "tel", placeholder: "07X XXX XXXX", required: true },
    ],
  },
 
  {
    id: "manufacturer",
    title: "Manufacturer",
    description: "Publish products and manage warranty terms.",
    fields: [
      { name: "companyName", label: "Company name", type: "text", placeholder: "Enter company name", required: true },
      { name: "businessRegNo", label: "Business registration no.", type: "text", placeholder: "e.g. PV 12345", required: true },
      { name: "website", label: "Website", type: "url", placeholder: "https://example.com", required: false },
      { name: "phone", label: "Phone number", type: "tel", placeholder: "07X XXX XXXX", required: true },
    ],
  },
  {
    id: "seller",
    title: "Seller",
    description: "Record sales and activate customer warranties.",
    fields: [
      { name: "shopName", label: "Shop / business name", type: "text", placeholder: "Enter shop name", required: true },
      { name: "businessRegNo", label: "Business registration no.", type: "text", placeholder: "e.g. PV 12345", required: true },
      { name: "shopAddress", label: "Shop address", type: "text", placeholder: "Enter shop address", required: true },
      { name: "phone", label: "Phone number", type: "tel", placeholder: "07X XXX XXXX", required: true },
    ],
  },
];