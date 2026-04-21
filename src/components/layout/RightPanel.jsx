import { useState } from "react";
import { ChevronDown } from "lucide-react";

export default function RightPanel({
  onSortChange,
  activeFilters,
  setActiveFilters,
  selectedCategories,
  setSelectedCategories,
  selectedPriorities,
  setSelectedPriorities,
  timeFilter,
  setTimeFilter,
}) {
  const [sortBy, setSortBy] = useState("recent");
  const [filterCategory, setFilterCategory] = useState(null);

  const sortOptions = [
    { id: "recent", label: "Last Modified" },
    { id: "oldest", label: "Oldest First" },
    { id: "title", label: "Title (A-Z)" },
  ];

  const categories = [
    { id: "personal", label: "Personal" },
    { id: "work", label: "Work" },
    { id: "house", label: "House" },
    { id: "financial", label: "Financial" },
  ];

  // Generate mock heatmap data for last 4 weeks
  const generateHeatmapData = () => {
    const data = {};
    const today = new Date();
    for (let i = 0; i < 28; i++) {
      const date = new Date(today);
      date.setDate(date.getDate() - i);
      const key = date.toISOString().split("T")[0];
      data[key] = Math.floor(Math.random() * 5); // 0-4 notes per day
    }
    return data;
  };

  const heatmapData = generateHeatmapData();
  const heatmapDates = Object.entries(heatmapData).reverse();

  const getHeatmapColor = (count) => {
    if (count === 0) return "rgb(246 244 241)";
    if (count === 1) return "#DFD0EC";
    if (count === 2) return "#C1B8DF";
    if (count === 3) return "#9B8EC7";
    return "#6B5B96";
  };

  const handleSortChange = (newSort) => {
    setSortBy(newSort);
    onSortChange?.(newSort);
  };

  const handleFilterChange = (category) => {
    setFilterCategory(category === filterCategory ? null : category);
    onFilterChange?.(category === filterCategory ? null : category);
  };

  return (
    <div className="flex flex-col gap-6 h-[calc(100vh-8rem)] sticky top-24">
      {/* Filters & Sort Card */}
      <div className="bg-surface-container rounded-lg p-5 flex-1 flex flex-col gap-4 shadow-md hover:shadow-lg transition-all border border-outline-variant/30">
        <h2 className="text-xs uppercase font-semibold text-text-sub">
          Curation Filters
        </h2>

        {/* Sort */}
        <div>
          <label className="text-xs uppercase font-semibold text-text-sub mb-2 block">
            Sort By
          </label>
          <div className="relative">
            <select
              value={sortBy}
              onChange={(e) => handleSortChange(e.target.value)}
              className="w-full appearance-none bg-surface-container-low border border-outline-variant/30 px-3 py-2 rounded-lg text-sm outline-none focus:border-primary transition-all focus:shadow-md cursor-pointer"
            >
              {sortOptions.map(({ id, label }) => (
                <option key={id} value={id}>
                  {label}
                </option>
              ))}
            </select>
            <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-text-sub pointer-events-none" />
          </div>
        </div>

        {/* Filter */}
        <div>
            <label className="text-xs uppercase font-semibold text-text-sub mb-2 block">
                Filter By
            </label>
            {[
                { id: "category", label: "Category" },
                { id: "priority", label: "Priority" },
                { id: "time", label: "Time" },
            ].map(({ id, label }) => (
                <label key={id} className="flex items-center gap-2 text-sm">
                <input
                    type="checkbox"
                    checked={activeFilters[id]}
                    onChange={() => {
                        setActiveFilters((prev) => {
                            const newValue = !prev[id];

                            // 🔥 RESET LOGIC
                            if (!newValue) {
                            if (id === "category") setSelectedCategories([]);
                            if (id === "priority") setSelectedPriorities([]);
                            if (id === "time") setTimeFilter(null);
                            }

                            return {
                            ...prev,
                            [id]: newValue,
                            };
                        });
                    }}
                    className="accent-primary"
                />
                {label}
                </label>
            ))}
        </div>

        {activeFilters.category && (
        <div className="mt-3 flex flex-wrap gap-2">
            {categories.map(({ id, label }) => (
            <button
                key={id}
                onClick={() => {
                setSelectedCategories((prev) =>
                    prev.includes(id)
                    ? prev.filter((c) => c !== id)
                    : [...prev, id]
                );
                }}
                className={`px-3 py-1 rounded-full text-xs ${
                selectedCategories.includes(id)
                    ? "bg-primary text-white"
                    : "bg-surface-container-low"
                }`}
            >
                {label}
            </button>
            ))}
        </div>
        )}

        {activeFilters.priority && (
        <div className="mt-3 flex gap-2">
            {["high", "moderate", "low"].map((p) => (
            <button
                key={p}
                onClick={() => {
                setSelectedPriorities((prev) =>
                    prev.includes(p)
                    ? prev.filter((x) => x !== p)
                    : [...prev, p]
                );
                }}
                className={`px-3 py-1 rounded-full text-xs ${
                selectedPriorities.includes(p)
                    ? "bg-primary text-white"
                    : "bg-surface-container-low"
                }`}
            >
                {p}
            </button>
            ))}
        </div>
        )}

        {activeFilters.time && (
        <div className="mt-3 space-y-2">
            {[
            { id: "recent", label: "Last 24h" },
            { id: "week", label: "This Week" },
            ].map(({ id, label }) => (
            <button
                key={id}
                onClick={() => setTimeFilter(id === timeFilter ? null : id)}
                className={`w-full text-left px-3 py-2 rounded-lg text-sm ${
                timeFilter === id
                    ? "bg-primary/20 text-primary"
                    : "hover:bg-surface-container-low"
                }`}
            >
                {label}
            </button>
            ))}
        </div>
        )}
    </div>

      {/* Consistency Heatmap */}
      <div className="bg-surface rounded-lg p-5 flex-1 flex flex-col shadow-md hover:shadow-lg transition-all border border-outline-variant/30">
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-xs uppercase font-semibold text-text-sub">
            Consistency
          </h2>
          <span className="text-[10px] text-text-sub bg-surface-container-low px-2 py-1 rounded">
            DEC 2024
          </span>
        </div>

        {/* Heatmap Grid */}
        <div className="grid grid-cols-7 gap-2 flex-1 place-items-center">
          {heatmapDates.map(([date, count], idx) => (
            <div
              key={idx}
              className="w-6 h-6 rounded-sm transition-all hover:scale-110 cursor-pointer hover:shadow-md shadow-sm"
              style={{
                backgroundColor: getHeatmapColor(count),
              }}
              title={`${date}: ${count} notes`}
            />
          ))}
        </div>

        {/* Legend */}
        <div className="flex items-center gap-2 mt-4 text-[10px] text-text-sub">
          <span>Less</span>
          {[0, 1, 2, 3, 4].map((i) => (
            <div
              key={i}
              className="w-3 h-3 rounded-sm shadow-sm"
              style={{ backgroundColor: getHeatmapColor(i) }}
            />
          ))}
          <span>More</span>
        </div>
      </div>
    </div>
  );
}