"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const NAV = [
  { href: "/products", label: "My Products", icon: "M4 4h16v16H4zM9 9h6v6H9z" },
  { href: "/products/register", label: "Register Product", icon: "M12 5v14M5 12h14" },
  { href: "/repairs", label: "Repairs & Service", icon: "M20 12a8 8 0 1 1-2.3-5.7M20 4v4h-4" },
  { href: "/warranty-history", label: "Warranty History", icon: "M12 4a8 8 0 1 0 0 16 8 8 0 0 0 0-16zM12 8v4l3 2" },
  { href: "/feedback", label: "Feedback", icon: "M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z" },
];

// Links to the auth pages in app/login and app/register.
// TODO: once auth is ready, show only "Sign out" for signed-in users.
const ACCOUNT_NAV = [
  { href: "/login", label: "Sign in", icon: "M15 3h4v18h-4M10 17l5-5-5-5M15 12H3" },
  { href: "/register", label: "Create account", icon: "M16 21v-2a4 4 0 0 0-8 0v2M12 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM19 8v6M22 11h-6" },
];

const linkClass = "flex items-center gap-3 rounded-lg px-4 py-2.5 text-sm hover:bg-white/5 hover:text-white";

export function Sidebar() {
  const pathname = usePathname();

  // The longest matching link wins, so /products/register highlights
  // "Register Product" and not "My Products".
  const active = NAV.filter((item) => pathname === item.href || pathname.startsWith(item.href + "/")).sort(
    (a, b) => b.href.length - a.href.length,
  )[0]?.href;

  return (
    <aside className="sticky top-0 flex h-screen w-60 shrink-0 flex-col bg-blue-950 px-4 py-6 text-slate-300">
      <div className="flex items-center gap-3 px-2">
        <span className="flex size-9 items-center justify-center rounded-lg bg-blue-600 text-lg font-bold text-white">W</span>
        <div>
          <p className="font-semibold text-white">WarrantyValuate</p>
          <p className="text-[10px] tracking-wide text-slate-400">CUSTOMER PORTAL</p>
        </div>
      </div>

      <nav className="mt-14 flex flex-col gap-2">
        {NAV.map((item) => {
          const isActive = item.href === active;
          return (
            <Link
              key={item.href}
              href={item.href}
              aria-current={isActive ? "page" : undefined}
              className={`flex items-center gap-3 rounded-lg px-4 py-2.5 text-sm ${
                isActive ? "bg-blue-600 font-semibold text-white" : "hover:bg-white/5 hover:text-white"
              }`}
            >
              <svg viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth={2} aria-hidden="true">
                <path d={item.icon} />
              </svg>
              {item.label}
            </Link>
          );
        })}
      </nav>

      <nav aria-label="Account" className="mt-auto flex flex-col gap-1 border-t border-white/10 pt-4">
        {ACCOUNT_NAV.map((item) => (
          <Link key={item.href} href={item.href} className={linkClass}>
            <svg viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth={2} aria-hidden="true">
              <path d={item.icon} />
            </svg>
            {item.label}
          </Link>
        ))}
      </nav>

      {/* TODO: show the signed-in user once auth is ready. */}
      <div className="mt-4 flex items-center gap-3 border-t border-white/10 px-1 pt-4">
        <span className="flex size-8 items-center justify-center rounded-full bg-blue-600 text-xs font-semibold text-white">CU</span>
        <div>
          <p className="text-sm font-semibold text-white">Customer User</p>
          <p className="text-xs text-slate-400">Customer account</p>
        </div>
      </div>
    </aside>
  );
}
