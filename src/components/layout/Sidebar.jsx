import { useState } from "react";
import { Home, User, House, Briefcase, Coins } from "lucide-react";

export default function Sidebar({ activeCategory, activePriority, onCategoryChange, onPriorityChange }) {
  const categories = [
    { id: "personal", label: "Personal", icon: User, color: "#6FAFA7" },
    { id: "house", label: "House", icon: House, color: "#E6A96B" },
    { id: "work", label: "Work", icon: Briefcase, color: "#9B8EC7" },
    { id: "financial", label: "Financial", icon: Coins, color: "#7FB685" },
  ];

  const priorities = [
    { id: "high", label: "High Priority", color: "#9B8EC7", bg: "#EFE7F5" },
    { id: "moderate", label: "Moderate", color: "#B4D3D9", bg: "#E8F5F7" },
    { id: "low", label: "Low Priority", color: "#E6A96B", bg: "#FFF2E2" },
  ];

  return (
    <div className="h-[calc(100vh-8rem)] sticky top-24 flex flex-col gap-6">
      {/* Home */}
      <div className="bg-white border border-border rounded-xl p-4 shadow-sm hover:shadow-md transition-shadow">
        <button
          onClick={() => {
            onCategoryChange(null);
            onPriorityChange(null);
          }}
          className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all ${
            !activeCategory && !activePriority
              ? "bg-primary/15 text-primary"
              : "text-text-main hover:bg-surface-soft"
          }`}
        >
          <Home className="w-5 h-5" />
          <span className="font-medium text-sm">Home</span>
        </button>
      </div>

      {/* Categories */}
      <div className="bg-white border border-border rounded-xl p-4 shadow-sm">
        <p className="text-xs uppercase font-semibold text-text-sub mb-3 px-2">Categories</p>
        <div className="space-y-2">
          {categories.map(({ id, label, icon: Icon, color }) => (
            <button
              key={id}
              onClick={() => onCategoryChange(id)}
              className={`w-full flex items-center gap-3 px-4 py-2.5 rounded-lg transition-all text-sm capitalize ${
                activeCategory === id
                  ? "bg-primary/15 text-primary font-medium"
                  : "text-text-main hover:bg-surface-soft"
              }`}
            >
              <Icon className="w-4 h-4" />
              {label}
            </button>
          ))}
        </div>
      </div>

      {/* Priorities */}
      <div className="space-y-2">
        <p className="text-xs uppercase font-semibold text-text-sub px-2">Priorities</p>
        {priorities.map(({ id, label, color, bg }) => (
          <button
            key={id}
            onClick={() => onPriorityChange(id)}
            className={`w-full p-3 rounded-lg border-2 transition-all text-sm font-medium text-left ${
              activePriority === id
                ? "shadow-sm scale-105"
                : "border-border hover:border-primary/30"
            }`}
            style={{
              backgroundColor: activePriority === id ? bg : "transparent",
              color: activePriority === id ? color : "inherit",
              borderColor: activePriority === id ? color : "currentColor",
            }}
          >
            {label}
          </button>
        ))}
      </div>

      {/* New Entry Button */}
      <button className="w-full bg-gradient-to-r from-primary to-secondary text-white font-semibold py-3 rounded-xl hover:shadow-lg transition-shadow flex items-center justify-center gap-2 mt-auto">
        <span>+</span>
        New Entry
      </button>
    </div>
  );
}