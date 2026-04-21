import { useState, useMemo, useEffect } from "react";
import NoteCard from "./NoteCard";
import NoteInput from "./NoteInput";
import { Pin } from "lucide-react";

export default function Feed({
  activeCategory,
  activePriority,
  sortBy,
  filterCategory,
}) {
  const [notes, setNotes] = useState([
    {
      id: 1,
      title: "Q4 Editorial Strategy Review",
      content:
        "Review the tone guidelines for the winter release. Focus on The Editorial Sanctuary pillars.",
      category: "work",
      priority: "high",
      isPinned: true,
      timestamp: "2 hours ago",
    },
    {
      id: 2,
      title: "Brand Palette Refresh",
      content:
        "Adjust the hex codes for Surface-Container-High to be slightly more warm.",
      category: "work",
      priority: "moderate",
      isPinned: false,
      timestamp: "Yesterday",
    },
    {
      id: 3,
      title: "Weekend Reading List",
      content:
        "Design of Everyday Things - Editorial Minimalism in 2024 - Psychology of Color Tones",
      category: "personal",
      priority: "moderate",
      isPinned: false,
      timestamp: "Yesterday",
    },
    {
      id: 4,
      title: "Grocery List",
      content: "Artisan bread, sea salt, organic honey, and dark roast beans.",
      category: "house",
      priority: "low",
      isPinned: false,
      timestamp: "Yesterday",
    },
    {
      id: 5,
      title: "Meeting Minutes: Project Aurora",
      content:
        'The clarity of the UI should dictate the user journey.',
      category: "work",
      priority: "high",
      isPinned: false,
      timestamp: "2 days ago",
    },
    {
      id: 6,
      title: "Apartment Renovation Ideas",
      content:
        "Consider light oak for the flooring to match the Atelier Sanctuary theme.",
      category: "house",
      priority: "moderate",
      isPinned: false,
      timestamp: "3 days ago",
    },
  ]);
  const [editingNote, setEditingNote] = useState(null);
  // Load notes from localStorage (runs once)
    useEffect(() => {
      const savedNotes = localStorage.getItem("notes");
      if (savedNotes) {
        setNotes(JSON.parse(savedNotes));
      }
    }, []);

    // Save notes whenever notes change
    useEffect(() => {
      localStorage.setItem("notes", JSON.stringify(notes));
    }, [notes]);

  // Filter and sort notes
  const filteredAndSortedNotes = useMemo(() => {
    let filtered = notes;

    // Filter by active category or priority
    if (activeCategory) {
      filtered = filtered.filter((note) => note.category === activeCategory);
    }
    if (activePriority) {
      filtered = filtered.filter((note) => note.priority === activePriority);
    }

    // Filter by category from right panel
    if (filterCategory) {
      filtered = filtered.filter((note) => note.category === filterCategory);
    }

    // Sort
    const sorted = [...filtered];
    switch (sortBy) {
      case "oldest":
        sorted.reverse();
        break;
      case "title":
        sorted.sort((a, b) => a.title.localeCompare(b.title));
        break;
      case "recent":
      default:
        // Already in recent order
        break;
    }

    return sorted;
  }, [notes, activeCategory, activePriority, sortBy, filterCategory]);

  const pinnedNotes = filteredAndSortedNotes.filter((note) => note.isPinned);
  const unpinnedNotes = filteredAndSortedNotes.filter((note) => !note.isPinned);

  const handleAddNote = (noteData) => {
    const newNote = {
      id: Date.now(),
      ...noteData,
      category: activeCategory || noteData.category,
      priority: activePriority || noteData.priority,
      isPinned: false,
      timestamp: new Date().toLocaleString(),
    };
    setNotes((prev) => [newNote, ...prev]);
  };

  const handlePin = (id) => {
    setNotes((prev) =>
      prev.map((note) =>
        note.id === id ? { ...note, isPinned: !note.isPinned } : note
      )
    );
  };

  const handleDelete = (id) => {
    setNotes((prev) => prev.filter((note) => note.id !== id));
  };

  const handleUpdateNote = (updatedNote) => {
    setNotes((prev) =>
      prev.map((note) =>
        note.id === updatedNote.id ? { ...note, ...updatedNote } : note
      )
    );
    setEditingNote(null); // close edit mode
  };


  return (
    <div className="flex flex-col gap-8">
      {/* Note Input */}
      <NoteInput
        onSubmit={handleAddNote}
        onUpdate={handleUpdateNote}   // ⭐ ADD
        editingNote={editingNote} 
        selectedCategory={activeCategory}
        selectedPriority={activePriority}
      />

      {/* Pinned Section */}
      {pinnedNotes.length > 0 && (
        <div>
          <div className="flex items-center gap-2 mb-4">
            <Pin className="w-4 h-4 text-primary" fill="currentColor" />
            <h2 className="text-xs uppercase font-semibold text-text-sub">
              Pinned Curations
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {pinnedNotes.map((note) => (
              <NoteCard
                key={note.id}
                {...note}
                onPin={handlePin}
                onDelete={handleDelete}
                onEdit={setEditingNote}
              />
            ))}
          </div>
        </div>
      )}

      {/* Recent Feed */}
      {unpinnedNotes.length > 0 && (
        <div>
          {pinnedNotes.length > 0 && (
            <h2 className="text-xs uppercase font-semibold text-text-sub mb-4">
              Recent Feed
            </h2>
          )}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {unpinnedNotes.map((note) => (
              <NoteCard
                key={note.id}
                {...note}
                onPin={handlePin}
                onDelete={handleDelete}
              />
            ))}
          </div>
        </div>
      )}

      {/* Empty State */}
      {filteredAndSortedNotes.length === 0 && (
        <div className="flex flex-col items-center justify-center py-12 text-center">
          <div className="text-4xl mb-2">📝</div>
          <h3 className="font-semibold text-text-main mb-1">No notes yet</h3>
          <p className="text-sm text-text-sub">
            {activeCategory || activePriority || filterCategory
              ? "Try adjusting your filters"
              : "Start by creating your first note"}
          </p>
        </div>
      )}
    </div>
  );
}