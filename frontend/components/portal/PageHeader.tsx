export function PageHeader({ title }: { title: string }) {
  return (
    <header className="flex items-center justify-between border-b border-slate-200 bg-white px-10 py-5">
      <div>
        <p className="text-xs text-slate-500">Customer Portal / {title}</p>
        <h1 className="mt-1 text-xl font-bold text-slate-900">{title}</h1>
      </div>
      <div className="flex items-center gap-6">
        <span className="flex items-center gap-2 rounded-lg border border-slate-200 px-4 py-2 text-xs text-slate-700">
          <span className="size-2.5 rounded-full bg-green-600" />
          Warranty account active
        </span>
        <span className="flex size-8 items-center justify-center rounded-full bg-slate-100 text-xs font-semibold text-slate-700">CU</span>
      </div>
    </header>
  );
}
