import { useState, useRef, useEffect } from "react";
import Placeholder from "@tiptap/extension-placeholder";
import {
  Bold,
  Italic,
  Underline,
  AlignLeft,
  AlignCenter,
  AlignRight,
  X,
} from "lucide-react";

import { useEditor, EditorContent } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import UnderlineExt from "@tiptap/extension-underline";
import TextAlign from "@tiptap/extension-text-align";

export default function NoteInput({
  onSubmit,
  selectedCategory,
  selectedPriority,
}) {
  const [active, setActive] = useState(false);
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState(selectedCategory || "personal");
  const [priority, setPriority] = useState(selectedPriority || "moderate");

  const cardRef = useRef(null);

  // ✅ TipTap Editor (stable config)
  const editor = useEditor({
    extensions: [
      StarterKit,
      UnderlineExt,
      TextAlign.configure({
        types: ["heading", "paragraph"],
      }),
      Placeholder.configure({
        placeholder: "Add more details here...",
        showOnlyWhenEditable: true,
      }),
    ],
    content: "",
  });

  // Outside click collapse
  useEffect(() => {
    function handleClickOutside(e) {
      if (cardRef.current && !cardRef.current.contains(e.target)) {
        setActive(false);
      }
    }

    document.addEventListener("click", handleClickOutside);
    return () => document.removeEventListener("click", handleClickOutside);
  }, []);

  const categories = [
    { id: "personal", label: "Personal" },
    { id: "work", label: "Work" },
    { id: "house", label: "House" },
    { id: "financial", label: "Financial" },
  ];

  const priorities = [
    { id: "high", label: "High" },
    { id: "moderate", label: "Moderate" },
    { id: "low", label: "Low" },
  ];

  // ✅ Submit
  const handleSubmit = () => {
    if (!editor) return;

    const content = editor.getHTML();

    if (title.trim() || content.trim() !== "<p></p>") {
      onSubmit?.({
        title: title.trim() || "Untitled",
        content,
        category,
        priority,
      });

      setTitle("");
      setActive(false);
      editor.commands.clearContent();

      setCategory(selectedCategory || "personal");
      setPriority(selectedPriority || "moderate");
    }
  };

  if (!editor) {
    return <div className="p-4 text-sm">Loading editor...</div>;
  }

  return (
    <div
      ref={cardRef}
      className={`bg-surface rounded-lg overflow-hidden border border-outline-variant/30 transition-all duration-200 ${
        active ? "shadow-lg" : "shadow-md hover:shadow-lg"
      }`}
    >
      {/* Title */}
      <div className="p-4 cursor-text" onClick={() => setActive(true)}>
        <input
          placeholder="Write a quick thought..."
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          onFocus={() => setActive(true)}
          className="w-full bg-transparent outline-none font-semibold text-sm placeholder-text-sub"
        />

        {/* Editor */}
        {active && (
          <EditorContent
            editor={editor}
            className="mt-2 text-sm min-h-[80px] outline-none prose-none"
          />
        )}
      </div>

      {/* Toolbar */}
      {active && (
        <div className="border-t border-outline-variant/20 bg-surface-container-low px-4 py-3 space-y-3">
          {/* Formatting */}
          <div className="flex items-center gap-2">
            <div className="flex gap-1 bg-surface border border-outline-variant/30 rounded-lg p-1 shadow-sm">
              <button
                onClick={() => editor.chain().focus().toggleBold().run()}
                className="p-2 rounded hover:bg-surface-container-low"
              >
                <Bold className="w-4 h-4" />
              </button>

              <button
                onClick={() => editor.chain().focus().toggleItalic().run()}
                className="p-2 rounded hover:bg-surface-container-low"
              >
                <Italic className="w-4 h-4" />
              </button>

              <button
                onClick={() => editor.chain().focus().toggleUnderline().run()}
                className="p-2 rounded hover:bg-surface-container-low"
              >
                <Underline className="w-4 h-4" />
              </button>
            </div>

            {/* Alignment */}
            <div className="flex gap-1 bg-surface border border-outline-variant/30 rounded-lg p-1 shadow-sm ml-2">
              <button
                onClick={() =>
                  editor.chain().focus().setTextAlign("left").run()
                }
                className="p-2 rounded hover:bg-surface-container-low"
              >
                <AlignLeft className="w-4 h-4" />
              </button>

              <button
                onClick={() =>
                  editor.chain().focus().setTextAlign("center").run()
                }
                className="p-2 rounded hover:bg-surface-container-low"
              >
                <AlignCenter className="w-4 h-4" />
              </button>

              <button
                onClick={() =>
                  editor.chain().focus().setTextAlign("right").run()
                }
                className="p-2 rounded hover:bg-surface-container-low"
              >
                <AlignRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Category & Priority */}
          <div className="flex gap-3">
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="px-3 py-2 rounded-lg border border-outline-variant/30 bg-surface text-sm"
            >
              {categories.map(({ id, label }) => (
                <option key={id} value={id}>
                  {label}
                </option>
              ))}
            </select>

            <select
              value={priority}
              onChange={(e) => setPriority(e.target.value)}
              className="px-3 py-2 rounded-lg border border-outline-variant/30 bg-surface text-sm"
            >
              {priorities.map(({ id, label }) => (
                <option key={id} value={id}>
                  {label}
                </option>
              ))}
            </select>

            {/* Actions */}
            <div className="flex gap-2 ml-auto">
              <button
                onClick={() => {
                  setActive(false);
                  setTitle("");
                  editor.commands.clearContent();
                }}
                className="px-3 py-2 rounded-lg border border-outline-variant/30 text-text-sub hover:bg-surface-container-low"
              >
                <X className="w-4 h-4" />
              </button>

              <button
                onClick={handleSubmit}
                className="px-4 py-2 rounded-lg bg-gradient-to-r from-primary to-secondary text-white text-sm shadow-md hover:shadow-lg"
              >
                Add
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}