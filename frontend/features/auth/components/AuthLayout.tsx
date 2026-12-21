import type { ReactNode } from "react";
import AuthHeader from "./AuthHeader";

const HIGHLIGHTS = [
  { title: "Register your products", text: "Keep every purchase and its warranty in one place." },
  { title: "Track warranty expiry", text: "See what is covered and for how long." },
  { title: "Request repairs online", text: "Submit service requests and follow their progress." },
];

interface AuthLayoutProps {
  heading: string;
  subheading: string;
  children: ReactNode;
}

// Split-screen layout for the sign-in and register pages:
// brand panel on the left (md and up), form on the right.
// On small screens the panel is hidden and AuthHeader is shown instead.
export default function AuthLayout({ heading, subheading, children }: AuthLayoutProps) {
  return (
    <div className="flex min-h-screen flex-col bg-white md:flex-row">
      <div className="md:hidden">
        <AuthHeader />
      </div>

      <aside className="sticky top-0 hidden h-screen w-[44%] max-w-xl shrink-0 flex-col justify-between bg-[#16245a] px-12 py-10 text-slate-300 md:flex">
        <div className="flex items-center gap-3">
          <span className="flex size-9 items-center justify-center rounded-lg bg-[#2f6bff] text-lg font-bold text-white">W</span>
          <div className="leading-tight">
            <p className="font-semibold text-white">WarrantyValuate</p>
            <p className="text-[10px] font-medium uppercase tracking-wide text-slate-400">Customer Portal</p>
          </div>
        </div>

        <div>
          <h2 className="text-3xl font-bold leading-tight text-white">{heading}</h2>
          <p className="mt-3 max-w-sm text-sm text-slate-300">{subheading}</p>

          <ul className="mt-10 space-y-5">
            {HIGHLIGHTS.map((item) => (
              <li key={item.title} className="flex gap-3">
                <span className="mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-full bg-[#2f6bff]/20 text-[#7aa2ff]">
                  <svg viewBox="0 0 24 24" className="size-3.5" fill="none" stroke="currentColor" strokeWidth={3} aria-hidden="true">
                    <path d="M5 12l5 5L20 7" />
                  </svg>
                </span>
                <div>
                  <p className="text-sm font-semibold text-white">{item.title}</p>
                  <p className="text-xs text-slate-400">{item.text}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>

        <p className="text-xs text-slate-500">Warranty management for customers, sellers and service centers.</p>
      </aside>

      <main className="flex flex-1 items-center justify-center px-6 py-10 md:px-12">
        <div className="w-full max-w-[400px]">{children}</div>
      </main>
    </div>
  );
}
