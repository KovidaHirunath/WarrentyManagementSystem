export default function AuthHeader() {
  return (
    <header className="bg-[#16245a]">
      <div className="flex h-[72px] items-center gap-3 px-9">
        <div className="flex h-7 w-7 items-center justify-center rounded-md bg-[#2f6bff] text-sm font-bold text-white">
          W
        </div>
        <div className="leading-tight">
          <p className="text-[15px] font-semibold text-white">WarrantyValuate</p>
          <p className="text-[9px] font-medium uppercase tracking-wide text-slate-300">
            Customer Portal
          </p>
        </div>
      </div>
    </header>
  );
}