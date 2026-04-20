export default function Sidebar() {
  return (
    <div className="h-[calc(100vh-8rem)] sticky top-24 bg-surface-soft border border-border rounded-xl p-6 flex flex-col justify-between">

      <div>
        <p className="text-xs uppercase text-text-sub mb-4">Library</p>

        <div className="space-y-2">
          <button className="bg-primary/20 text-primary w-full text-left px-4 py-3 rounded-lg">
            Home
          </button>

          <p className="text-xs text-text-sub mt-4">Category</p>
          <button className="block">Personal</button>
          <button className="block">House</button>
          <button className="block">Work</button>
          <button className="block">Financial</button>

          <p className="text-xs text-text-sub mt-4">Priority</p>
          <button>High</button>
          <button>Moderate</button>
          <button>Low</button>
        </div>
      </div>
    </div>
  );
}