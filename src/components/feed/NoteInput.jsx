import { useState, useEffect } from "react";
import {
  Bold,
  Italic,
  Underline,
  AlignLeft,
  AlignCenter,
  AlignRight,
  X,
  Plus
} from "lucide-react";

export default function NoteInput({
  onSubmit,
  onUpdate,
  editingNote,
  selectedCategory,
  selectedPriority,
}) {
  const [active, setActive] = useState(false);
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [category, setCategory] = useState(selectedCategory || "personal");
  const [priority, setPriority] = useState(selectedPriority || "moderate");
  const [isBold, setIsBold] = useState(false);
  const [isItalic, setIsItalic] = useState(false);
  const [isUnderline, setIsUnderline] = useState(false);
  const [fontSize, setFontSize] = useState("sm");
  const [alignment, setAlignment] = useState("left");

  useEffect(() => {
    if (selectedCategory) setCategory(selectedCategory);
  }, [selectedCategory]);

  useEffect(() => {
    if (selectedPriority) setPriority(selectedPriority);
  }, [selectedPriority]);

  useEffect(() => {
    if (editingNote) {
      setActive(true);

      setTitle(editingNote.title);
      setContent(editingNote.content);
      setCategory(editingNote.category);
      setPriority(editingNote.priority);

      // restore styles (optional but good)
      if (editingNote.style) {
        setIsBold(editingNote.style.fontWeight === "bold");
        setIsItalic(editingNote.style.fontStyle === "italic");
        setIsUnderline(editingNote.style.textDecoration === "underline");
        setAlignment(editingNote.style.textAlign || "left");
        setFontSize(editingNote.style.fontSize || "sm");
      }
    }
  }, [editingNote]);
  useEffect(() => {
    if (editingNote) {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }, [editingNote]);
  useEffect(() => {
    if (!editingNote) {
      resetForm();
    }
  }, [editingNote]);

  const categories = [
      { id: "personal", label: "Personal" },
      { id: "work", label: "Work" },
      { id: "house", label: "House" },
      { id: "financial", label: "Financial" },
  ];

  const priorities = [
    { id: "high", label: "High", color: "#9B8EC7" },
    { id: "moderate", label: "Moderate", color: "#B4D3D9" },
    { id: "low", label: "Low", color: "#E6A96B" },
  ];

  const fontSizes = [
    { id: "sm", label: "S" },
    { id: "base", label: "M" },
    { id: "lg", label: "L" },
  ];

  const handleSubmit = () => {
    if (title.trim() || content.trim()) {
      const noteData = {
        id: editingNote?.id,
        title: title.trim() || "Untitled",
        content: content.trim(),
        category,
        priority,
        style: {
          fontWeight: isBold ? "bold" : "normal",
          fontStyle: isItalic ? "italic" : "normal",
          textDecoration: isUnderline ? "underline" : "none",
          textAlign: alignment,
          fontSize,
        },
      };
      /*setTitle("");
      setContent("");
      setActive(false);
      setCategory(selectedCategory || "personal");
      setPriority(selectedPriority || "moderate");
      setIsBold(false);
      setIsItalic(false);
      setIsUnderline(false);
      setFontSize("sm");
      setAlignment("left");
      */
    if (editingNote) {
      onUpdate?.(noteData);   // EDIT
    } else {
      onSubmit?.(noteData);   // CREATE
    }

    //resetForm(); // cleaner
    }
  };
  const resetForm = () => {
    setTitle("");
    setContent("");
    setCategory(selectedCategory || "personal");
    setPriority(selectedPriority || "moderate");
    setIsBold(false);
    setIsItalic(false);
    setIsUnderline(false);
    setFontSize("sm");
    setAlignment("left");
    setActive(false);
  };
  return (
    <div className="bg-white border border-border rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-shadow">
      {/* Main Input */}
      <div
        className="p-4 cursor-text"
        onClick={() => setActive(true)}
      >
        <input
          placeholder="Write a quick thought..."
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          onFocus={() => setActive(true)}
          className="w-full bg-transparent outline-none font-semibold text-sm placeholder-text-sub"
        />
        {active && (
          <textarea
            placeholder="Add more details here..."
            value={content}
            onChange={(e) => setContent(e.target.value)}
            onInput={(e) => {
              e.target.style.height = "auto";
              e.target.style.height = e.target.scrollHeight + "px";
            }}
            className="w-full bg-transparent outline-none text-sm mt-2 resize-none placeholder-text-sub"
          />
        )}
      </div>

      {/* Toolbar */}
      {active && (
        <div className="border-t border-border bg-surface-soft px-4 py-3 space-y-3">
          {/* Text Formatting */}
          <div className="flex items-center gap-2">
            <div className="flex gap-1 bg-white border border-border rounded-lg p-1">
              <button
                onClick={() => setIsBold(!isBold)}
                className={`p-2 rounded transition-colors ${
                  isBold ? "bg-primary text-white" : "hover:bg-surface-soft"
                }`}
                title="Bold"
              >
                <Bold className="w-4 h-4" />
              </button>
              <button
                onClick={() => setIsItalic(!isItalic)}
                className={`p-2 rounded transition-colors ${
                  isItalic ? "bg-primary text-white" : "hover:bg-surface-soft"
                }`}
                title="Italic"
              >
                <Italic className="w-4 h-4" />
              </button>
              <button
                onClick={() => setIsUnderline(!isUnderline)}
                className={`p-2 rounded transition-colors ${
                  isUnderline ? "bg-primary text-white" : "hover:bg-surface-soft"
                }`}
                title="Underline"
              >
                <Underline className="w-4 h-4" />
              </button>
            </div>

            {/* Font Size */}
            <div className="flex gap-1 bg-white border border-border rounded-lg p-1 ml-2">
              {fontSizes.map(({ id, label }) => (
                <button
                  key={id}
                  onClick={() => setFontSize(id)}
                  className={`px-3 py-2 rounded transition-colors text-xs font-semibold ${
                    fontSize === id
                      ? "bg-primary text-white"
                      : "hover:bg-surface-soft"
                  }`}
                  title={`Font size ${label}`}
                >
                  {label}
                </button>
              ))}
            </div>

            {/* Alignment */}
            <div className="flex gap-1 bg-white border border-border rounded-lg p-1 ml-2">
              <button
                onClick={() => setAlignment("left")}
                className={`p-2 rounded transition-colors ${
                  alignment === "left"
                    ? "bg-primary text-white"
                    : "hover:bg-surface-soft"
                }`}
                title="Align left"
              >
                <AlignLeft className="w-4 h-4" />
              </button>
              <button
                onClick={() => setAlignment("center")}
                className={`p-2 rounded transition-colors ${
                  alignment === "center"
                    ? "bg-primary text-white"
                    : "hover:bg-surface-soft"
                }`}
                title="Align center"
              >
                <AlignCenter className="w-4 h-4" />
              </button>
              <button
                onClick={() => setAlignment("right")}
                className={`p-2 rounded transition-colors ${
                  alignment === "right"
                    ? "bg-primary text-white"
                    : "hover:bg-surface-soft"
                }`}
                title="Align right"
              >
                <AlignRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Category & Priority */}
          <div className="flex gap-3">
            {/* Category Select */}
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="px-3 py-2 rounded-lg border border-border bg-white text-sm outline-none focus:border-primary transition-colors"
            >
              {categories.map(({ id, label }) => (
                <option key={id} value={id}>
                  {label}
                </option>
              ))}
            </select>

            {/* Priority Select */}
            <select
              value={priority}
              onChange={(e) => setPriority(e.target.value)}
              className="px-3 py-2 rounded-lg border border-border bg-white text-sm outline-none focus:border-primary transition-colors"
            >
              {priorities.map(({ id, label }) => (
                <option key={id} value={id}>
                  {label}
                </option>
              ))}
            </select>

            {/* Action Buttons */}
            <div className="flex gap-2 ml-auto">
              <button
                onClick={resetForm}
                className="px-3 py-2 rounded-lg border border-border text-text-sub hover:bg-surface-soft transition-colors text-sm"
              >
                <X className="w-4 h-4" />
              </button>
              <button
                onClick={handleSubmit}
                className="p-3 rounded-full bg-[#F5F5DC] text-gray-800 shadow-md hover:scale-105 transition flex items-center justify-center"
              >
                {editingNote ? "Update" : <Plus className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}