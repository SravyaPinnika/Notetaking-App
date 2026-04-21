import { Trash2, Pin } from "lucide-react";

export default function NoteCard({
  id,
  title,
  content,
  category,
  priority,
  isPinned,
  timestamp,
  style,
  onPin,
  onDelete,
  onEdit,
}) {
  const colors = {
    personal: { bg: "#E8F3F1", accent: "#6FAFA7", border: "#C1E5E0" },
    work: { bg: "#EFE7F5", accent: "#9B8EC7", border: "#DFD0EC" },
    house: { bg: "#FFF2E2", accent: "#E6A96B", border: "#FFE4C4" },
    financial: { bg: "#EAF4EC", accent: "#7FB685", border: "#D4EAE0" },
  };

  const priorityIntensity = {
    high: 1,
    moderate: 0.6,
    low: 0.3,
  };

  const c = colors[category];
  const intensity = priorityIntensity[priority] || 0.6;

  // Apply intensity to the accent color
  const adjustedBg = `${c.bg}${Math.round(intensity * 100)
    .toString(16)
    .padStart(2, "0")}`;

  return (
    <div
      className="group p-5 rounded-xl border-2 hover:shadow-md transition-all duration-200 hover:-translate-y-1 relative overflow-hidden"
      style={{
        backgroundColor: c.bg,
        borderColor: c.border,
        opacity: 0.7 + intensity * 0.3, // Priority affects opacity too
      }}
    >
      {/* Category Badge */}
      <div className="flex items-center justify-between mb-2">
        <span
          className="text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full"
          style={{ backgroundColor: c.accent, color: "white" }}
        >
          {category}
        </span>

        {/* Priority Indicator */}
        <div
          className="w-2 h-2 rounded-full"
          style={{ backgroundColor: c.accent, opacity: intensity }}
        />
      </div>

      {/* Title */}
      <h3 className="font-semibold text-sm mt-2 line-clamp-2">{title}</h3>

      {/* Content Preview */}
        <p
          className="mt-2 line-clamp-3"
          style={{
            fontWeight: style?.fontWeight || "normal",
            fontStyle: style?.fontStyle || "normal",
            textDecoration: style?.textDecoration || "none",
            textAlign: style?.textAlign || "left",
            fontSize:
              style?.fontSize === "lg"
                ? "16px"
                : style?.fontSize === "base"
                ? "14px"
                : "12px",
          }}
        >
          {content}
        </p>
      
      {/* Footer */}
      <div className="flex items-center justify-between mt-3 text-[10px] text-text-sub">
        <span>{timestamp}</span>

        {/* Action Buttons */}
        <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
           {/* EDIT BUTTON ⭐ */}
          <button
            onClick={() =>
              onEdit?.({
                id,
                title,
                content,
                category,
                priority,
                isPinned,
                style,
              })
            }
            className="p-1 hover:bg-white/50 rounded-md transition-colors"
            title="Edit"
          >
            ✏️
          </button>
          <button
            onClick={() => onPin?.(id)}
            className="p-1 hover:bg-white/50 rounded-md transition-colors"
            title={isPinned ? "Unpin" : "Pin"}
          >
            <Pin
              className="w-3 h-3"
              fill={isPinned ? c.accent : "none"}
              stroke={c.accent}
            />
          </button>
          <button
            onClick={() => onDelete?.(id)}
            className="p-1 hover:bg-white/50 rounded-md transition-colors"
            title="Delete"
          >
            <Trash2 className="w-3 h-3 text-red-400" />
          </button>
        </div>
      </div>
    </div>
  );
}