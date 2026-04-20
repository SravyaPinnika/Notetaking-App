export default function RightPanel() {
  return (
    <div className="flex flex-col gap-6">

      <div className="bg-surface-soft border border-border rounded-xl p-5 h-[65%]">
        <h2 className="text-xs uppercase text-text-sub mb-4">
          Filters
        </h2>
      </div>

      <div className="bg-surface-soft border border-border rounded-xl p-5 h-[35%]">
        <h2 className="text-xs uppercase text-text-sub mb-2">
          Consistency
        </h2>

        <div className="grid grid-cols-7 gap-1">
          {Array(28).fill(0).map((_, i) => (
            <div key={i} className="w-3 h-3 bg-primary/40 rounded-sm" />
          ))}
        </div>
      </div>

    </div>
  );
}