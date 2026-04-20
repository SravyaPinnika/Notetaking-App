export default function NoteCard({ title, category, priority }) {
  const colors = {
    personal: { bg: "#E8F3F1", accent: "#6FAFA7" },
    work: { bg: "#EFE7F5", accent: "#9B8EC7" },
    house: { bg: "#FFF2E2", accent: "#E6A96B" },
    financial: { bg: "#EAF4EC", accent: "#7FB685" },
  };

  const c = colors[category];

  return (
    <div
      className="p-5 rounded-xl border hover:-translate-y-1"
      style={{
        backgroundColor: c.bg,
        borderLeft: `4px solid ${c.accent}`,
        borderColor: "#E4E3DF"
      }}
    >
      <span
        className="text-[10px] font-bold uppercase"
        style={{ color: c.accent }}
      >
        {category}
      </span>

      <h3 className="font-semibold mt-1">{title}</h3>

      <p className="text-sm text-text-sub">
        Sample content...
      </p>
    </div>
  );
}