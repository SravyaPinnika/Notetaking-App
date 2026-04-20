import { Bell, Settings } from "lucide-react";

export default function Navbar() {
  return (
    <header className="fixed top-0 w-full h-20 px-8 flex justify-between items-center bg-bg/80 backdrop-blur-md border-b border-border z-50">

      <div className="flex items-center gap-4">
        <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-primary to-secondary flex items-center justify-center text-white">
          ✨
        </div>
        <h1 className="text-xl font-semibold">The Curator</h1>
      </div>

      <div className="flex items-center gap-6">

        {/* Search */}
        <div className="flex items-center bg-surface-soft px-4 py-2 rounded-full w-64 border border-border">
          <span className="text-text-sub text-sm mr-2">🔍</span>
          <input
            placeholder="Search..."
            className="bg-transparent outline-none w-full text-sm"
          />
          <span className="text-[10px] text-text-sub ml-2">ctrl+k</span>
        </div>

        <Bell className="w-5 h-5 text-text-sub" />
        <Settings className="w-5 h-5 text-text-sub" />

        <div className="w-10 h-10 rounded-full bg-gray-300" />
      </div>
    </header>
  );
}