import { useState } from "react";

export default function NoteInput() {
  const [active, setActive] = useState(false);

  return (
    <div
      onClick={() => setActive(true)}
      className="bg-surface-soft border border-border rounded-xl p-3"
    >
      <input
        placeholder="Write a thought..."
        className="w-full bg-transparent outline-none"
      />

      {active && (
        <div className="mt-3 flex justify-between text-sm text-text-sub">
          <div>B I U • Align • Size</div>
          <button className="bg-primary text-white px-3 py-1 rounded-lg">
            Add
          </button>
        </div>
      )}
    </div>
  );
}