import { Sidebar } from "@/components/portal/Sidebar";

// Wraps every page inside app/(portal)/ with the sidebar.
// The (portal) folder name is a route group: it is not part of the URL.
export default function PortalLayout({ children }: LayoutProps<"/">) {
  return (
    <div className="flex min-h-screen">
      <Sidebar />
      <div className="min-w-0 flex-1 bg-slate-50">{children}</div>
    </div>
  );
}
