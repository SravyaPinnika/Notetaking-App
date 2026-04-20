import { Bell, Settings, Search } from "lucide-react";
import { useState } from "react";

export default function Navbar() {
  const [searchActive, setSearchActive] = useState(false);

  return (
    <header className="fixed top-0 w-full h-20 px-8 flex justify-between items-center bg-gradient-to-b from-bg via-bg to-bg/95 backdrop-blur-md border-b border-border z-50">
      {/* Logo & Title */}
      <div className="flex items-center gap-4">
        <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-primary to-secondary flex items-center justify-center text-white font-bold text-lg">
          ✨
        </div>
        <h1 className="text-lg font-semibold text-text-main">The Curator</h1>
      </div>

      {/* Search & Actions */}
      <div className="flex items-center gap-6">
        {/* Search */}
        <div
          className={`flex items-center transition-all ${
            searchActive ? "w-72" : "w-64"
          } bg-surface-soft px-4 py-2 rounded-full border border-border hover:border-primary/30 focus-within:border-primary`}
        >
          <Search className="w-4 h-4 text-text-sub mr-2" />
          <input
            placeholder="Search entries..."
            onFocus={() => setSearchActive(true)}
            onBlur={() => setSearchActive(false)}
            className="bg-transparent outline-none w-full text-sm text-text-main placeholder-text-sub"
          />
          <span className="text-[10px] text-text-sub ml-2 font-mono bg-white px-2 py-1 rounded">
            ⌘K
          </span>
        </div>

        {/* Icons */}
        <button
          className="p-2 hover:bg-surface-soft rounded-lg transition-colors text-text-sub hover:text-text-main"
          title="Notifications"
        >
          <Bell className="w-5 h-5" />
        </button>
        <button
          className="p-2 hover:bg-surface-soft rounded-lg transition-colors text-text-sub hover:text-text-main"
          title="Settings"
        >
          <Settings className="w-5 h-5" />
        </button>

        {/* Profile Avatar */}
        <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center text-white font-semibold cursor-pointer hover:shadow-lg transition-shadow">
          C
        </div>
      </div>
    </header>
  );
}