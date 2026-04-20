import NoteCard from "./NoteCard";
import NoteInput from "./NoteInput";

export default function Feed() {
  return (
    <div className="flex flex-col gap-8">

      <NoteInput />

      <div>
        <h2 className="text-xs uppercase text-text-sub mb-4">
          Pinned
        </h2>
      </div>

      <div className="columns-2 gap-6 space-y-6">
        <NoteCard title="Reading List" category="personal" priority="medium" />
        <NoteCard title="Grocery List" category="house" priority="low" />
        <NoteCard title="Meeting Notes" category="work" priority="high" />
      </div>

    </div>
  );
}